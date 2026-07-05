import { Hono } from "hono";
import { z } from "zod";
import { db, schema } from "../db";
import { eq } from "drizzle-orm";
import type { AuthVariables } from "../auth/middleware";

const summaries = new Hono<{ Variables: AuthVariables }>();

// POST /api/summaries — create a summary for a transcription
summaries.post("/", async (c) => {
  const userId = c.get("userId");

  try {
    const body = await c.req.json();
    const parsed = z.object({
      transcriptionId: z.string().min(1),
      content: z.string().min(1),
      actionItems: z.string().optional(),
      keyDecisions: z.string().optional(),
      modelVersion: z.string().optional(),
    }).safeParse(body);

    if (!parsed.success) {
      return c.json({ message: parsed.error.issues[0].message }, 400);
    }

    const { transcriptionId, content, actionItems, keyDecisions, modelVersion } = parsed.data;

    // Verify transcription belongs to user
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

    const id = crypto.randomUUID();
    const now = new Date();

    await db.insert(schema.summaries).values({
      id,
      transcriptionId,
      userId,
      content,
      actionItems,
      keyDecisions,
      modelVersion,
      createdAt: now,
      updatedAt: now,
    });

    return c.json(
      {
        id,
        transcriptionId,
        userId,
        content,
        actionItems,
        keyDecisions,
        modelVersion,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
      },
      201
    );
  } catch (err) {
    console.error("Create summary error:", err);
    return c.json({ message: "Internal server error" }, 500);
  }
});

// GET /api/transcriptions/:transcriptionId/summary — get summary for a transcription
summaries.get("/:transcriptionId", async (c) => {
  const userId = c.get("userId");
  const transcriptionId = c.req.param("transcriptionId");

  const results = await db
    .select()
    .from(schema.summaries)
    .where(eq(schema.summaries.transcriptionId, transcriptionId))
    .limit(1);

  if (results.length === 0) {
    return c.json({ message: "Summary not found" }, 404);
  }

  const s = results[0];
  if (s.userId !== userId) {
    return c.json({ message: "Not authorized" }, 403);
  }

  return c.json({
    id: s.id,
    transcriptionId: s.transcriptionId,
    userId: s.userId,
    content: s.content,
    actionItems: s.actionItems,
    keyDecisions: s.keyDecisions,
    modelVersion: s.modelVersion,
    createdAt: s.createdAt.toISOString(),
    updatedAt: s.updatedAt.toISOString(),
  });
});

export { summaries };
