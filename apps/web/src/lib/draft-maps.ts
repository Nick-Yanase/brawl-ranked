import type { CatalogResponse, UserMapStats } from "@brawl/shared";
import { rankedModeKey } from "./game-modes";
import { searchKey } from "./search";

export type DraftMap = CatalogResponse["maps"][number] & { modeKey: string; games: number };

/** Mapas dos modos da ranqueada: primeiro os que o usuário mais joga, depois em ordem alfabética */
export function draftMaps(catalog: CatalogResponse["maps"], played: UserMapStats[]): DraftMap[] {
  const games = new Map(played.map((m) => [m.mapId, m.games]));
  const byName = new Map<string, DraftMap>();

  for (const map of catalog) {
    const modeKey = rankedModeKey(map.mode);
    if (!modeKey) continue;
    const candidate = { ...map, modeKey, games: games.get(map.id) ?? 0 };
    // O catálogo repete mapas em variações de eventos: o original é o de menor id
    const key = `${searchKey(map.name)}:${modeKey}`;
    const current = byName.get(key);
    const better =
      !current ||
      candidate.games > current.games ||
      (candidate.games === current.games && candidate.id < current.id);
    if (better) byName.set(key, candidate);
  }

  return [...byName.values()].sort((a, b) => b.games - a.games || a.name.localeCompare(b.name));
}
