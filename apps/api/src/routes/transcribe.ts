import { Hono } from "hono";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db, schema } from "../db";
import type { AuthVariables } from "../auth/middleware";
import { transcribeAudio } from "../services/transcriber";
import { summarizeTranscript } from "../services/summarizer";

const transcribe = new Hono<{ Variables: AuthVariables }>();

transcribe.post("/", async (c) => {
  const userId = c.get("userId");

  const body = await c.req.json();
  const parsed = z.object({
    recordingUrl: z.string().url("Valid recording URL is required"),
    title: z.string().min(1).optional(),
  }).safeParse(body);

  if (!parsed.success) {
    return c.json({ message: parsed.error.issues[0].message }, 400);
  }

  const { recordingUrl, title } = parsed.data;
  const now = new Date();

  // Create transcription record
  const txId = crypto.randomUUID();
  await db.insert(schema.transcriptions).values({
    id: txId,
    userId,
    title: title || "Untitled Meeting",
    recordingUrl,
    status: "processing",
    createdAt: now,
    updatedAt: now,
  });

  try {
    // Transcribe via Whisper
    const transcript = await transcribeAudio(recordingUrl);

    // Update transcription with transcript
    await db
      .update(schema.transcriptions)
      .set({ transcript, status: "ready", updatedAt: new Date() })
      .where(eq(schema.transcriptions.id, txId));

    // Summarize via GPT
    const summary = await summarizeTranscript(transcript);

    // Store summary
    const summaryId = crypto.randomUUID();
    await db.insert(schema.summaries).values({
      id: summaryId,
      transcriptionId: txId,
      userId,
      content: summary.content,
      actionItems: summary.actionItems,
      keyDecisions: summary.keyDecisions,
      modelVersion: "gpt-4o-mini",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return c.json({
      transcription: {
        id: txId,
        title: title || "Untitled Meeting",
        transcript,
        status: "ready",
      },
      summary: {
        id: summaryId,
        content: summary.content,
        actionItems: summary.actionItems,
        keyDecisions: summary.keyDecisions,
      },
    }, 201);
  } catch (err) {
    // Mark as error
    await db
      .update(schema.transcriptions)
      .set({ status: "error", updatedAt: new Date() })
      .where(eq(schema.transcriptions.id, txId));

    console.error("Transcription pipeline error:", err);
    return c.json({
      message: err instanceof Error ? err.message : "Transcription failed",
      transcriptionId: txId,
    }, 500);
  }
});

export { transcribe };
