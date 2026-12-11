import { getCatalog } from "@brawl/core";
import { Hono } from "hono";
import { requireAuth } from "../middlewares/auth";
import { rateLimit } from "../middlewares/rate-limit";
import type { AppEnv } from "../types";

export const catalogRoutes = new Hono<AppEnv>()
  .use(requireAuth, rateLimit("USER_LIMITER"))
  .get("/", async (c) => {
    c.header("Cache-Control", "private, max-age=3600");
    return c.json(await getCatalog(c.var.db));
  });
