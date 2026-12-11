import { getCommunityMapStats } from "@brawl/core";
import { apiError } from "@brawl/shared";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import { requireAuth } from "../middlewares/auth";
import { rateLimit } from "../middlewares/rate-limit";
import type { AppEnv } from "../types";

// map_id é integer no Postgres: um número fora desse intervalo faria a consulta falhar com 500
const paramsSchema = z.object({ id: z.coerce.number().int().positive().max(2_147_483_647) });

export const mapsRoutes = new Hono<AppEnv>().use(requireAuth, rateLimit("USER_LIMITER")).get(
  "/:id/stats",
  zValidator("param", paramsSchema, (result, c) => {
    if (!result.success) return c.json(apiError("INVALID_INPUT", "Id de mapa inválido"), 400);
  }),
  async (c) => {
    const { id } = c.req.valid("param");
    c.header("Cache-Control", "private, max-age=600"); // o navegador reaproveita por 10 min
    return c.json(await getCommunityMapStats(c.var.db, id));
  },
);
