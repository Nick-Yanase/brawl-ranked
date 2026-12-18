import { describe, expect, it } from "vitest";
import { brawlerRows, sortRows, sumStats } from "./performance";

const maps = [
  {
    mapId: 1,
    games: 4,
    wins: 3,
    trios: [],
    brawlers: [
      { brawlerId: 10, games: 3, wins: 3 },
      { brawlerId: 20, games: 1, wins: 0 },
    ],
  },
  { mapId: 2, games: 2, wins: 1, trios: [], brawlers: [{ brawlerId: 10, games: 2, wins: 1 }] },
];

describe("desempenho", () => {
  it("soma partidas e vitórias de todos os mapas", () => {
    expect(sumStats(maps)).toEqual({ games: 6, wins: 4 });
    expect(sumStats([])).toEqual({ games: 0, wins: 0 });
  });

  it("junta o mesmo brawler jogado em mapas diferentes", () => {
    expect(brawlerRows(maps)).toEqual([
      { id: 10, games: 5, wins: 4 },
      { id: 20, games: 1, wins: 0 },
    ]);
  });

  it("ordena por partidas ou pelos melhores, sem premiar poucos jogos", () => {
    const rows = [
      { id: 1, games: 1, wins: 1 },
      { id: 2, games: 10, wins: 8 },
      { id: 3, games: 12, wins: 3 },
    ];
    expect(sortRows(rows, "games").map((r) => r.id)).toEqual([3, 2, 1]);
    expect(sortRows(rows, "best").map((r) => r.id)).toEqual([2, 1, 3]);
  });
});
