import { describe, expect, it } from "vitest";
import type { BattleLogItem } from "../clients/supercell";
import { battleHash, parseBattleTime, parseRankedBattle } from "./parse";

const player = (tag: string, brawlerId: number) => ({
  tag,
  name: tag,
  brawler: { id: brawlerId, name: "X" },
});
const blue = [player("#2PP", 16000000), player("#2QQ", 16000001), player("#2RR", 16000002)];
const red = [player("#9PP", 16000003), player("#9QQ", 16000004), player("#9RR", 16000005)];

const item = (result: "victory" | "defeat", teams: (typeof blue)[]): BattleLogItem => ({
  battleTime: "20261015T183000.000Z",
  event: { id: 15000007, mode: "gemGrab", map: "Hard Rock Mine" },
  battle: { mode: "gemGrab", type: "soloRanked", result, duration: 120, teams },
});

describe("parse", () => {
  it("converte o battleTime da API", () => {
    expect(parseBattleTime("20261015T183000.000Z").toISOString()).toBe("2026-10-15T18:30:00.000Z");
  });

  it("gera o mesmo hash em qualquer ordem de tags", async () => {
    expect(await battleHash("t", ["#2PP", "#9QQ"])).toBe(await battleHash("t", ["#9QQ", "#2PP"]));
  });

  it("ignora partidas que não são ranqueadas, inclusive as de troféus", async () => {
    for (const type of ["friendly", "ranked"]) {
      const base = item("victory", [blue, red]);
      expect(
        await parseRankedBattle({ ...base, battle: { ...base.battle, type } }, "#2PP"),
      ).toBeNull();
    }
  });

  it("a mesma partida vista pelos dois times gera o mesmo registro", async () => {
    const fromBlue = await parseRankedBattle(item("victory", [blue, red]), "#2PP");
    const fromRed = await parseRankedBattle(item("defeat", [red, blue]), "#9QQ");

    expect(fromBlue?.id).toBe(fromRed?.id);
    expect(fromBlue?.winningTeam).toBe(fromRed?.winningTeam);
    expect(fromBlue?.user.result).toBe("victory");
    expect(fromRed?.user.result).toBe("defeat");
  });
});
