import { describe, expect, it } from "vitest";
import { draftMaps } from "./draft-maps";

const map = (id: number, name: string, mode: string) => ({ id, name, mode, imageUrl: null });
const played = (mapId: number, games: number) => ({
  mapId,
  games,
  wins: 0,
  brawlers: [],
  trios: [],
});

describe("draftMaps", () => {
  it("só traz os modos da ranqueada, nos dois formatos de nome", () => {
    const maps = draftMaps(
      [
        map(1, "A", "Gem Grab"),
        map(2, "B", "gemGrab"),
        map(3, "C", "Solo Showdown"),
        map(4, "D", "Gem Grab 5v5"),
      ],
      [],
    );
    expect(maps.map((m) => m.id)).toEqual([1, 2]);
  });

  it("entre mapas repetidos fica com o original", () => {
    const maps = draftMaps([map(9, "Undermine", "Gem Grab"), map(2, "Undermine", "Gem Grab")], []);
    expect(maps.map((m) => m.id)).toEqual([2]);
  });

  it("entre mapas repetidos prefere o que o usuário jogou", () => {
    const maps = draftMaps(
      [map(2, "Undermine", "Gem Grab"), map(9, "Undermine", "Gem Grab")],
      [played(9, 1)],
    );
    expect(maps.map((m) => m.id)).toEqual([9]);
  });

  it("mostra primeiro os mais jogados e depois a ordem alfabética", () => {
    const maps = draftMaps(
      [map(1, "B", "Heist"), map(2, "A", "Heist"), map(3, "C", "Heist"), map(4, "D", "Heist")],
      [played(3, 1), played(4, 5)],
    );
    expect(maps.map((m) => m.name)).toEqual(["D", "C", "A", "B"]);
  });
});
