import { type UserMapStats, type WinStat, wilsonLowerBound } from "@brawl/shared";

export type PerformanceSort = "games" | "best";
export type PerformanceRow = WinStat & { id: number };

export function sumStats(stats: WinStat[]): WinStat {
  return stats.reduce<WinStat>(
    (total, s) => ({ games: total.games + s.games, wins: total.wins + s.wins }),
    { games: 0, wins: 0 },
  );
}

export const mapRows = (maps: UserMapStats[]): PerformanceRow[] =>
  maps.map(({ mapId, games, wins }) => ({ id: mapId, games, wins }));

/** Soma cada brawler em todos os mapas */
export function brawlerRows(maps: UserMapStats[]): PerformanceRow[] {
  const rows = new Map<number, PerformanceRow>();
  for (const { brawlers } of maps) {
    for (const { brawlerId, games, wins } of brawlers) {
      const row = rows.get(brawlerId) ?? { id: brawlerId, games: 0, wins: 0 };
      rows.set(brawlerId, { ...row, games: row.games + games, wins: row.wins + wins });
    }
  }
  return [...rows.values()];
}

/** "best" usa o limite de Wilson: 1 vitória em 1 jogo não passa na frente de 8 em 10 */
export function sortRows(rows: PerformanceRow[], sort: PerformanceSort): PerformanceRow[] {
  const byGames = (a: PerformanceRow, b: PerformanceRow) => b.games - a.games || b.wins - a.wins;
  const byBest = (a: PerformanceRow, b: PerformanceRow) =>
    wilsonLowerBound(b) - wilsonLowerBound(a) || byGames(a, b);
  return [...rows].sort(sort === "best" ? byBest : byGames);
}
