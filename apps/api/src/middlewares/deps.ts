import { createSupercellClient } from "@brawl/core";
import { createDb } from "@brawl/db";
import { createMiddleware } from "hono/factory";
import type { AppEnv } from "../types";

export const deps = createMiddleware<AppEnv>(async (c, next) => {
  const { db, close } = createDb(c.env.DATABASE_URL);
  c.set("db", db);
  c.set("supercell", createSupercellClient(c.env.BRAWL_API_TOKEN));
  try {
    await next();
  } finally {
    // Fecha a conexão depois que a resposta já saiu, sem atrasar o usuário
    c.executionCtx.waitUntil(close());
  }
});
