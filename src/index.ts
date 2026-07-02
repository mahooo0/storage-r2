import { serve } from "@hono/node-server";
import { app } from "./app.js";
import { env } from "./env.js";

serve({ fetch: app.fetch, port: env.port }, (info) => {
  console.log(`storage-r2 listening on http://localhost:${info.port}`);
  console.log(`  bucket:     ${env.r2.bucket}`);
  console.log(`  public url: ${env.publicUrl}`);
  console.log(`  auth:       ${env.apiKey ? "X-API-Key required" : "open"}`);
});
