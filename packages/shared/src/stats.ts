import type { CommunityMapStats, WinStat } from "./types";

export function winRate({ wins, games }: WinStat): number {
  return games === 0 ? 0 : wins / games;
}

/** Limite inferior do intervalo de Wilson (95% de confiança). */
export function wilsonLowerBound({ wins, games }: WinStat, z = 1.96): number {
  if (games === 0) return 0;
  const p = wins / games;
  const z2 = z * z;
  const center = p + z2 / (2 * games);
  const margin = z * Math.sqrt((p * (1 - p) + z2 / (4 * games)) / games);
  return (center - margin) / (1 + z2 / games);
}

/** Win rate "puxada" para 50% quando há poucos jogos: soma `weight` jogos imaginários meio a meio. */
export function smoothedWinRate({ wins, games }: WinStat, weight = 10): number {
  return (wins + weight * 0.5) / (games + weight);
}

/** Com menos partidas que isso no mapa, o brawler não entra nas sugestões. */
export const MIN_SUGGESTION_GAMES = 5;

export type DraftSuggestion = WinStat & {
  brawlerId: number;
  mapScore: number; // força no mapa (Wilson)
  counterScore: number; // vantagem média contra os inimigos já escolhidos
  score: number;
};

export function suggestPicks(
  stats: CommunityMapStats,
  picked: { allies: number[]; enemies: number[]; bans?: number[] },
  options: { minGames?: number; limit?: number } = {},
): DraftSuggestion[] {
  const { minGames = MIN_SUGGESTION_GAMES, limit = 10 } = options;
  const unavailable = new Set([...picked.allies, ...picked.enemies, ...(picked.bans ?? [])]);
  const matchups = new Map(stats.matchups.map((m) => [`${m.brawlerId}:${m.enemyId}`, m]));

  return stats.brawlers
    .filter((b) => !unavailable.has(b.brawlerId) && b.games >= minGames)
    .map((b) => {
      const mapScore = wilsonLowerBound(b);
      const deltas = picked.enemies.map((enemyId) => {
        const m = matchups.get(`${b.brawlerId}:${enemyId}`);
        return m ? smoothedWinRate(m) - 0.5 : 0; // sem dados = neutro
      });
      const counterScore =
        deltas.length > 0 ? deltas.reduce((sum, d) => sum + d, 0) / deltas.length : 0;
      return {
        brawlerId: b.brawlerId,
        games: b.games,
        wins: b.wins,
        mapScore,
        counterScore,
        score: mapScore + counterScore,
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
