import { Hono } from "hono";
import { z } from "zod";
import { db, schema } from "../db";
import { eq } from "drizzle-orm";
import type { AuthVariables } from "../auth/middleware";
import { sendSummaryViaWhatsApp } from "../services/whatsapp";

const whatsapp = new Hono<{ Variables: AuthVariables }>();

whatsapp.post("/send-summary", async (c) => {
  const userId = c.get("userId");

  const body = await c.req.json();
  const parsed = z.object({
    transcriptionId: z.string().min(1),
    phoneNumber: z.string().min(1),
  }).safeParse(body);

  if (!parsed.success) {
    return c.json({ message: parsed.error.issues[0].message }, 400);
  }

  const { transcriptionId, phoneNumber } = parsed.data;

  // Fetch the transcription
  const txResults = await db
    .select()
    .from(schema.transcriptions)
    .where(eq(schema.transcriptions.id, transcriptionId))
    .limit(1);

  if (txResults.length === 0) {
    return c.json({ message: "Transcription not found" }, 404);
  }

  if (txResults[0].userId !== userId) {
    return c.json({ message: "Not authorized" }, 403);
  }

  // Fetch the summary
  const summaryResults = await db
    .select()
    .from(schema.summaries)
    .where(eq(schema.summaries.transcriptionId, transcriptionId))
    .limit(1);

  if (summaryResults.length === 0) {
    return c.json({ message: "Summary not found for this transcription" }, 404);
  }

  const tx = txResults[0];
  const summary = summaryResults[0];

  // Send via WhatsApp
  const result = await sendSummaryViaWhatsApp(phoneNumber, {
    title: tx.title,
    content: summary.content,
    actionItems: summary.actionItems || undefined,
    keyDecisions: summary.keyDecisions || undefined,
  });

  if (!result.success) {
    return c.json({ message: result.error || "Failed to send WhatsApp message" }, 500);
  }

  return c.json({
    success: true,
    messageId: result.messageId,
  });
});

export { whatsapp };
