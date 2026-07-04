import { createMiddleware } from "hono/factory";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-in-production";

// Type for authenticated variables
export type AuthVariables = {
  userId: string;
};

// JWT auth middleware
export const authMiddleware = createMiddleware<{ Variables: AuthVariables }>(
  async (c, next) => {
    const authHeader = c.req.header("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return c.json({ message: "Missing or invalid authorization header" }, 401);
    }

    const token = authHeader.slice(7);
    try {
      const payload = jwt.verify(token, JWT_SECRET) as { userId: string };
      c.set("userId", payload.userId);
      await next();
    } catch {
      return c.json({ message: "Invalid or expired token" }, 401);
    }
  }
);

export { JWT_SECRET };
