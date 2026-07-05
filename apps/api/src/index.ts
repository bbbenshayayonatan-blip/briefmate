import "dotenv/config";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { auth } from "./auth";
import { authMiddleware } from "./auth/middleware";
import { transcriptions } from "./routes/transcriptions";
import { summaries } from "./routes/summaries";

const app = new Hono();

// Global CORS
app.use("/api/*", cors());

// Health check (public)
app.get("/api/health", (c) => {
  return c.json({ status: "ok", service: "briefmate-api" });
});

// Auth routes (public: signup, login; /me has inline authMiddleware)
app.route("/api/auth", auth);

// Protected routes
app.use("/api/transcriptions/*", authMiddleware);
app.route("/api/transcriptions", transcriptions);

app.use("/api/summaries/*", authMiddleware);
app.route("/api/summaries", summaries);

const port = parseInt(process.env.PORT || "3001", 10);
console.log(`📝 BriefMate API starting on port ${port}...`);

export default {
  port,
  fetch: app.fetch,
};
