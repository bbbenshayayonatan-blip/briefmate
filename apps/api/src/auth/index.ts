import { Hono } from "hono";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db, schema } from "../db";
import { eq } from "drizzle-orm";
import { authMiddleware, JWT_SECRET, type AuthVariables } from "./middleware";

const auth = new Hono<{ Variables: AuthVariables }>();

// Validation schemas
const signupSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  password: z.string().min(8),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// POST /api/auth/signup (public)
auth.post("/signup", async (c) => {
  try {
    const body = await c.req.json();
    const parsed = signupSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ message: parsed.error.issues[0].message }, 400);
    }
    const { name, email, password } = parsed.data;

    const existing = await db
      .select()
      .from(schema.users)
      .where(eq(schema.users.email, email))
      .limit(1);
    if (existing.length > 0) {
      return c.json({ message: "An account with this email already exists" }, 409);
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const id = crypto.randomUUID();
    const now = new Date();

    await db.insert(schema.users).values({
      id, name, email, passwordHash, createdAt: now, updatedAt: now,
    });

    const token = jwt.sign({ userId: id }, JWT_SECRET, { expiresIn: "7d" });
    return c.json({ user: { id, email, name, createdAt: now.toISOString() }, token }, 201);
  } catch (err) {
    console.error("Signup error:", err);
    return c.json({ message: "Internal server error" }, 500);
  }
});

// POST /api/auth/login (public)
auth.post("/login", async (c) => {
  try {
    const body = await c.req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ message: parsed.error.issues[0].message }, 400);
    }
    const { email, password } = parsed.data;

    const users = await db
      .select()
      .from(schema.users)
      .where(eq(schema.users.email, email))
      .limit(1);
    if (users.length === 0) {
      return c.json({ message: "Invalid email or password" }, 401);
    }
    const user = users[0];
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return c.json({ message: "Invalid email or password" }, 401);
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
    return c.json({
      user: { id: user.id, email: user.email, name: user.name, createdAt: user.createdAt.toISOString() },
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    return c.json({ message: "Internal server error" }, 500);
  }
});

// GET /api/auth/me (protected - uses inline middleware)
auth.get("/me", authMiddleware, async (c) => {
  const userId = c.get("userId");
  const users = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.id, userId))
    .limit(1);
  if (users.length === 0) return c.json({ message: "User not found" }, 404);
  const user = users[0];
  return c.json({
    id: user.id, email: user.email, name: user.name, createdAt: user.createdAt.toISOString(),
  });
});

export { auth };
