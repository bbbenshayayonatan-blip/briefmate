import { Hono } from "hono";
import { z } from "zod";
import { db, schema } from "../db";
import { eq } from "drizzle-orm";
import { authMiddleware, type AuthVariables } from "../auth/middleware";

const authPhone = new Hono<{ Variables: AuthVariables }>();

authPhone.put("/phone", authMiddleware, async (c) => {
  const userId = c.get("userId");

  const body = await c.req.json();
  const parsed = z.object({
    phoneNumber: z.string().min(1, "Phone number is required"),
  }).safeParse(body);

  if (!parsed.success) {
    return c.json({ message: parsed.error.issues[0].message }, 400);
  }

  const { phoneNumber } = parsed.data;
  const now = new Date();

  await db
    .update(schema.users)
    .set({ phoneNumber, updatedAt: now })
    .where(eq(schema.users.id, userId));

  return c.json({ success: true, phoneNumber });
});

// GET current phone number
authPhone.get("/phone", authMiddleware, async (c) => {
  const userId = c.get("userId");

  const users = await db
    .select({ phoneNumber: schema.users.phoneNumber })
    .from(schema.users)
    .where(eq(schema.users.id, userId))
    .limit(1);

  if (users.length === 0) return c.json({ message: "User not found" }, 404);

  return c.json({ phoneNumber: users[0].phoneNumber || null });
});

export { authPhone };
