import { describe, expect, it } from "vitest";
import { suggestPicks, wilsonLowerBound } from "./stats";

describe("wilsonLowerBound", () => {
  it("retorna 0 sem jogos", () => {
    expect(wilsonLowerBound({ wins: 0, games: 0 })).toBe(0);
  });

  it("bate com o valor calculado à mão", () => {
    expect(wilsonLowerBound({ wins: 30, games: 50 })).toBeCloseTo(0.4618, 3);
  });

  it("coloca 3/3 abaixo de 55/100", () => {
    expect(wilsonLowerBound({ wins: 3, games: 3 })).toBeLessThan(
      wilsonLowerBound({ wins: 55, games: 100 }),
    );
  });
});

describe("suggestPicks", () => {
  const stats = {
    mapId: 1,
    trios: [],
    brawlers: [
      { brawlerId: 1, games: 100, wins: 50 },
      { brawlerId: 2, games: 100, wins: 50 },
      { brawlerId: 3, games: 100, wins: 60 },
    ],
    matchups: [{ brawlerId: 2, enemyId: 3, games: 40, wins: 32 }],
  };

  it("não sugere brawler já escolhido", () => {
    const ids = suggestPicks(stats, { allies: [], enemies: [3] }).map((s) => s.brawlerId);
    expect(ids).not.toContain(3);
  });

  it("não sugere brawler banido", () => {
    const ids = suggestPicks(stats, { allies: [], enemies: [], bans: [3] }).map((s) => s.brawlerId);
    expect(ids).toEqual([1, 2]);
  });

  it("prioriza quem vence o inimigo escolhido", () => {
    const [first] = suggestPicks(stats, { allies: [], enemies: [3] });
    expect(first?.brawlerId).toBe(2);
  });
});
