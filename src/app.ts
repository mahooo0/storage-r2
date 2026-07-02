import { Hono } from "hono";
import { nanoid } from "nanoid";
import { env } from "./env.js";
import { apiKeyAuth } from "./auth.js";
import { putObject } from "./storage.js";

export const app = new Hono();

app.get("/health", (c) => c.json({ ok: true, backend: "r2" }));

app.post("/upload", apiKeyAuth(env.apiKey), async (c) => {
  const body = await c.req.parseBody();
  const file = body["file"];
  if (!(file instanceof File)) {
    return c.json({ error: "field 'file' is required (multipart/form-data)" }, 400);
  }

  const ext = extname(file.name);
  const key = `${new Date().toISOString().slice(0, 10)}/${nanoid(16)}${ext}`;
  const bytes = new Uint8Array(await file.arrayBuffer());

  const result = await putObject(key, bytes, file.type || "application/octet-stream");
  return c.json(result, 201);
});

function extname(name: string): string {
  const i = name.lastIndexOf(".");
  if (i < 0 || i === name.length - 1) return "";
  const ext = name.slice(i).toLowerCase();
  return /^\.[a-z0-9]{1,8}$/.test(ext) ? ext : "";
}
