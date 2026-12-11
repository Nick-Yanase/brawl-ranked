import type { SupercellClient } from "@brawl/core";
import type { Db } from "@brawl/db";

/** Variáveis de ambiente (wrangler.jsonc, .dev.vars e secrets) */
export type Bindings = {
  DATABASE_URL: string;
  SUPABASE_URL: string;
  BRAWL_API_TOKEN: string;
  CORS_ORIGIN: string; // uma ou mais origens, separadas por vírgula
  USER_LIMITER: RateLimit; // bindings de "ratelimits" no wrangler.jsonc
  UPSTREAM_LIMITER: RateLimit;
};

/** Valores que os middlewares deixam disponíveis para as rotas em c.var */
export type Variables = {
  db: Db;
  supercell: SupercellClient;
  userId: string;
};

export type AppEnv = { Bindings: Bindings; Variables: Variables };
