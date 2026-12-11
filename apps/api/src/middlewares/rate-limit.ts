import { apiError } from "@brawl/shared";
import { createMiddleware } from "hono/factory";
import type { AppEnv } from "../types";

type Limiter = "USER_LIMITER" | "UPSTREAM_LIMITER";

/** Precisa vir depois do requireAuth, porque conta por userId. */
export const rateLimit = (limiter: Limiter) =>
  createMiddleware<AppEnv>(async (c, next) => {
    const { success } = await c.env[limiter].limit({ key: c.var.userId });
    if (!success) {
      return c.json(
        apiError("RATE_LIMITED", "Muitas requisições. Tente de novo em instantes"),
        429,
      );
    }
    await next();
  });
