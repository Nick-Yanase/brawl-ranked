import { SupercellApiError } from "@brawl/core";
import { apiError } from "@brawl/shared";
import { type Context, Hono } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import { deps } from "./middlewares/deps";
import { catalogRoutes } from "./routes/catalog";
import { mapsRoutes } from "./routes/maps";
import { meRoutes } from "./routes/me";
import type { AppEnv } from "./types";

const app = new Hono<AppEnv>();

app.use("*", secureHeaders());
app.use(
  "*",
  cors({
    // CORS_ORIGIN pode ter várias origens: "https://brawl-ranked.pages.dev,https://dev.brawl-ranked.pages.dev"
    origin: (origin, c: Context<AppEnv>) => {
      const allowed = c.env.CORS_ORIGIN.split(",").map((o) => o.trim());
      return allowed.includes(origin) ? origin : null;
    },
    allowHeaders: ["Authorization", "Content-Type"],
    allowMethods: ["GET", "POST", "OPTIONS"],
    maxAge: 86400, // o navegador guarda a resposta do preflight por 1 dia
  }),
);

// Antes do deps: o health check não precisa de banco
app.get("/health", (c) => c.json({ ok: true }));

app.use("*", deps);
app.route("/me", meRoutes);
app.route("/maps", mapsRoutes);
app.route("/catalog", catalogRoutes);

app.onError((err, c) => {
  if (err instanceof SupercellApiError) {
    if (err.status === 404)
      return c.json(apiError("TAG_NOT_FOUND", "Tag não encontrada no Brawl Stars"), 404);
    if (err.status === 503)
      return c.json(apiError("GAME_MAINTENANCE", "Brawl Stars em manutenção"), 503);
    if (err.status === 429) {
      return c.json(
        apiError("RATE_LIMITED", "O Brawl Stars está ocupado. Tente de novo em instantes"),
        503,
      );
    }
    console.error(err); // 403 aqui = chave inválida ou IP do proxy fora da lista
    return c.json(apiError("UPSTREAM_ERROR", "Falha ao consultar o Brawl Stars"), 502);
  }
  if (err instanceof Error && err.name === "TimeoutError") {
    return c.json(apiError("UPSTREAM_ERROR", "O Brawl Stars demorou para responder"), 504);
  }
  console.error(err);
  return c.json(apiError("INTERNAL", "Erro interno"), 500);
});

export default app;
