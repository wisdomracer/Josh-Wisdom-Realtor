import "dotenv/config";
import cors from "cors";
import express from "express";
import { z } from "zod";
import { getSampleListings } from "./listings.js";

const env = z.object({
  PORT: z.coerce.number().default(8787),
  WEB_ORIGIN: z.string().url().default("http://localhost:5173"),
  DATABASE_URL: z.string().optional(),
  CLERK_SECRET_KEY: z.string().optional()
}).parse(process.env);

const app = express();

app.use(cors({ origin: env.WEB_ORIGIN, credentials: true }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "josh-wisdom-realtor-api",
    databaseConfigured: Boolean(env.DATABASE_URL),
    clerkConfigured: Boolean(env.CLERK_SECRET_KEY)
  });
});

app.get("/api/listings", (_req, res) => {
  res.json({ listings: getSampleListings() });
});

app.listen(env.PORT, () => {
  console.log(`Josh Wisdom Realtor API listening on ${env.PORT}`);
});
