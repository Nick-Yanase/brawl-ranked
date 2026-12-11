import { apiError } from "@brawl/shared";
import { createMiddleware } from "hono/factory";
import { createRemoteJWKSet, jwtVerify } from "jose";
import type { AppEnv } from "../types";

// Guardado fora da função: o jose baixa as chaves públicas uma vez e reaproveita
let jwks: ReturnType<typeof createRemoteJWKSet> | undefined;

export const requireAuth = createMiddleware<AppEnv>(async (c, next) => {
  const header = c.req.header("Authorization");
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return c.json(apiError("UNAUTHENTICATED", "Não autenticado"), 401);

  jwks ??= createRemoteJWKSet(new URL(`${c.env.SUPABASE_URL}/auth/v1/.well-known/jwks.json`));

  try {
    const { payload } = await jwtVerify(token, jwks, {
      issuer: `${c.env.SUPABASE_URL}/auth/v1`,
      audience: "authenticated",
      algorithms: ["ES256", "RS256"], // só os algoritmos das JWT Signing Keys do Supabase
    });
    if (!payload.sub) throw new Error("Token sem usuário");
    // Recusa sessões anônimas, caso o login anônimo do Supabase seja ligado algum dia
    if (payload.role !== "authenticated" || payload.is_anonymous === true) {
      throw new Error("Tipo de usuário não permitido");
    }
    c.set("userId", payload.sub);
  } catch {
    return c.json(apiError("UNAUTHENTICATED", "Token inválido ou expirado"), 401);
  }

  await next();
});
