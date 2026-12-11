import {
  createBrawlApiClient,
  createSupercellClient,
  listTagsToSync,
  pruneOldBattles,
  refreshCommunityStats,
  refreshUserStats,
  SupercellApiError,
  syncCatalog,
  syncTag,
} from "@brawl/core";
import { createDb } from "@brawl/db";
import pLimit from "p-limit";

const RETENTION_DAYS = 60;
const CONCURRENCY = 3;

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Variável de ambiente ${name} não definida`);
  return value;
}

async function main() {
  const { db, close } = createDb(requireEnv("DATABASE_URL"), { max: CONCURRENCY + 1 });
  const supercell = createSupercellClient(requireEnv("BRAWL_API_TOKEN"));
  const brawlapi = createBrawlApiClient();

  try {
    // 1. Catálogo: falhar aqui não deve impedir o resto
    try {
      const catalog = await syncCatalog(db, brawlapi);
      console.log(`Catálogo: ${catalog.brawlers} brawlers, ${catalog.maps} mapas`);
    } catch (err) {
      console.warn("Falha ao atualizar o catálogo:", err);
    }

    // 2. Tags, no máximo 3 ao mesmo tempo. Contas com a mesma tag dividem uma consulta.
    const tags = await listTagsToSync(db);
    const limit = pLimit(CONCURRENCY);
    const results = await Promise.allSettled(
      tags.map((t) => limit(() => syncTag({ db, supercell }, t.playerTag, t.userIds))),
    );

    let newBattles = 0;
    let failures = 0;
    let rateLimited = 0;
    results.forEach((result, i) => {
      if (result.status === "fulfilled") {
        newBattles += result.value.newBattles;
        return;
      }
      failures++;
      if (result.reason instanceof SupercellApiError && result.reason.status === 429) rateLimited++;
      console.error(`Falha em ${tags[i]?.playerTag}:`, result.reason);
    });
    console.log(
      `Tags: ${tags.length}, falhas: ${failures} (429: ${rateLimited}), partidas novas: ${newBattles}`,
    );
    if (rateLimited > 0)
      console.warn("A Supercell limitou as requisições; considerem reduzir CONCURRENCY");

    // 3. Limpeza primeiro e recálculo depois, para as estatísticas não contarem partidas apagadas
    await pruneOldBattles(db, RETENTION_DAYS);
    await refreshCommunityStats(db);
    await refreshUserStats(db); // sem userId = todos os usuários
    console.log("Estatísticas recalculadas");

    // Falha geral = todas falharam (provavelmente chave ou proxy com problema)
    if (tags.length > 0 && failures === tags.length) process.exitCode = 1;
  } finally {
    await close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
