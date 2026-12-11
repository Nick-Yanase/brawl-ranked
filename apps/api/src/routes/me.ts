import { claimSync, createProfile, getProfile, getUserStats, syncPlayer } from "@brawl/core";
import { apiError, MINUTE, type ProfileResponse, profileInputSchema } from "@brawl/shared";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { requireAuth } from "../middlewares/auth";
import { rateLimit } from "../middlewares/rate-limit";
import type { AppEnv } from "../types";

const SYNC_COOLDOWN_MS = 5 * MINUTE;
const PROFILE_NOT_FOUND = apiError("PROFILE_NOT_FOUND", "Perfil não criado");
const PROFILE_EXISTS = apiError("PROFILE_EXISTS", "Perfil já existe");

type ProfileRow = NonNullable<Awaited<ReturnType<typeof getProfile>>>;

const toResponse = (p: ProfileRow): ProfileResponse => ({
  id: p.id,
  name: p.name,
  playerTag: p.playerTag,
  lastSyncedAt: p.lastSyncedAt?.toISOString() ?? null,
});

export const meRoutes = new Hono<AppEnv>()
  .use(requireAuth, rateLimit("USER_LIMITER"))

  .get("/", async (c) => {
    const profile = await getProfile(c.var.db, c.var.userId);
    if (!profile) return c.json(PROFILE_NOT_FOUND, 404);
    return c.json(toResponse(profile));
  })

  .post(
    "/profile",
    rateLimit("UPSTREAM_LIMITER"), // cada tentativa consulta a Supercell, inclusive com tag errada
    zValidator("json", profileInputSchema, (result, c) => {
      if (!result.success) {
        const message = result.error.issues[0]?.message ?? "Dados inválidos";
        return c.json(apiError("INVALID_INPUT", message), 400);
      }
    }),
    async (c) => {
      const { db, supercell, userId } = c.var;
      const input = c.req.valid("json");

      if (await getProfile(db, userId)) return c.json(PROFILE_EXISTS, 409);

      // Lança SupercellApiError 404 se a tag não existir (tratado no onError)
      await supercell.getPlayer(input.playerTag);

      // null = um pedido simultâneo criou o perfil primeiro
      const created = await createProfile(db, { id: userId, ...input });
      if (!created) return c.json(PROFILE_EXISTS, 409);

      // Importa as últimas 25 partidas na hora, para o usuário não começar com tela vazia.
      // Conta como o primeiro sync (cooldown). Se falhar, o perfil continua criado e o cron tenta de novo.
      try {
        await claimSync(db, userId, SYNC_COOLDOWN_MS);
        await syncPlayer({ db, supercell }, created);
      } catch (err) {
        console.error("Sincronização inicial falhou:", err);
      }

      const profile = (await getProfile(db, userId)) ?? created;
      return c.json(toResponse(profile), 201);
    },
  )

  .get("/player", rateLimit("UPSTREAM_LIMITER"), async (c) => {
    const profile = await getProfile(c.var.db, c.var.userId);
    if (!profile) return c.json(PROFILE_NOT_FOUND, 404);
    c.header("Cache-Control", "private, max-age=300"); // o navegador reaproveita por 5 min
    return c.json(await c.var.supercell.getPlayer(profile.playerTag));
  })

  .post("/sync", async (c) => {
    const { db, supercell, userId } = c.var;
    const profile = await getProfile(db, userId);
    if (!profile) return c.json(PROFILE_NOT_FOUND, 404);

    if (!(await claimSync(db, userId, SYNC_COOLDOWN_MS))) {
      return c.json(
        apiError("SYNC_COOLDOWN", "Aguarde alguns minutos para sincronizar de novo"),
        429,
      );
    }

    return c.json(await syncPlayer({ db, supercell }, profile));
  })

  .get("/stats", async (c) => {
    return c.json(await getUserStats(c.var.db, c.var.userId));
  });
