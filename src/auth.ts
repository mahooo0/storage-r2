import type { MiddlewareHandler } from "hono";

export function apiKeyAuth(expected: string | null): MiddlewareHandler {
  if (!expected) {
    return async (_c, next) => next();
  }
  return async (c, next) => {
    const provided = c.req.header("x-api-key");
    if (provided !== expected) {
      return c.json({ error: "unauthorized" }, 401);
    }
    await next();
  };
}
