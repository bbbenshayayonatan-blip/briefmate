import { Hono } from "hono";
import { z } from "zod";
import { db, schema } from "../db";
import { eq, desc } from "drizzle-orm";
import type { AuthVariables } from "../auth/middleware";

const transcriptions = new Hono<{ Variables: AuthVariables }>();

// POST /api/transcriptions — create a new transcription
transcriptions.post("/", async (c) => {
  const userId = c.get("userId");

  try {
    const body = await c.req.json();
    const parsed = z.object({
      title: z.string().min(1),
      recordingUrl: z.string().url().optional(),
      duration: z.number().positive().optional(),
    }).safeParse(body);

    if (!parsed.success) {
      return c.json({ message: parsed.error.issues[0].message }, 400);
    }

    const { title, recordingUrl, duration } = parsed.data;
    const id = crypto.randomUUID();
    const now = new Date();

    await db.insert(schema.transcriptions).values({
      id,
      userId,
      title,
      recordingUrl,
      duration,
      status: "processing",
      createdAt: now,
      updatedAt: now,
    });

    return c.json(
      {
        id,
        userId,
        title,
        recordingUrl,
        duration,
        status: "processing",
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
      },
      201
    );
  } catch (err) {
    console.error("Create transcription error:", err);
    return c.json({ message: "Internal server error" }, 500);
  }
});

// GET /api/transcriptions — list user's transcriptions
transcriptions.get("/", async (c) => {
  const userId = c.get("userId");

  const results = await db
    .select()
    .from(schema.transcriptions)
    .where(eq(schema.transcriptions.userId, userId))
    .orderBy(desc(schema.transcriptions.createdAt))
    .limit(50);

  return c.json(
    results.map((t) => ({
      id: t.id,
      userId: t.userId,
      title: t.title,
      recordingUrl: t.recordingUrl,
      transcript: t.transcript,
      status: t.status,
      duration: t.duration,
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
    }))
  );
});

// GET /api/transcriptions/:id — get a single transcription
transcriptions.get("/:id", async (c) => {
  const userId = c.get("userId");
  const id = c.req.param("id");

  const results = await db
    .select()
    .from(schema.transcriptions)
    .where(eq(schema.transcriptions.id, id))
    .limit(1);

  if (results.length === 0) {
    return c.json({ message: "Transcription not found" }, 404);
  }

  const t = results[0];
  if (t.userId !== userId) {
    return c.json({ message: "Not authorized" }, 403);
  }

  return c.json({
    id: t.id,
    userId: t.userId,
    title: t.title,
    recordingUrl: t.recordingUrl,
    transcript: t.transcript,
    status: t.status,
    duration: t.duration,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  });
});

export { transcriptions };
