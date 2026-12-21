import { describe, expect, it } from "vitest";
import { groupByClass } from "./brawler-classes";

const brawler = (id: number, name: string, className: string | null) => ({
  id,
  name,
  imageUrl: null,
  class: className,
});
const summary = (groups: ReturnType<typeof groupByClass>) =>
  groups.map((g) => [g.label, g.brawlers.map((b) => b.name)]);

describe("groupByClass", () => {
  it("traduz as sete classes da BrawlAPI", () => {
    const names = [
      "Support",
      "Controller",
      "Artillery",
      "Marksman",
      "Damage Dealer",
      "Assassin",
      "Tank",
    ];
    const groups = groupByClass(names.map((name, i) => brawler(i, `B${i}`, name)));
    expect(groups.map((g) => g.label)).toEqual([
      "Tanque",
      "Algoz",
      "Destruidor",
      "Tiro Preciso",
      "Detonador",
      "Controle",
      "Suporte",
    ]);
  });

  it("ordena por nome dentro da classe e esconde classes vazias", () => {
    const groups = groupByClass([
      brawler(1, "PIPER", "Marksman"),
      brawler(2, "MANDY", "Marksman"),
      brawler(3, "BULL", "Tank"),
    ]);
    expect(summary(groups)).toEqual([
      ["Tanque", ["BULL"]],
      ["Tiro Preciso", ["MANDY", "PIPER"]],
    ]);
  });

  it("deixa por último quem não tem classe conhecida", () => {
    const groups = groupByClass([
      brawler(1, "NOVO", null),
      brawler(2, "OUTRO", "Unknown"),
      brawler(3, "POCO", "Support"),
    ]);
    expect(summary(groups)).toEqual([
      ["Suporte", ["POCO"]],
      ["Outros", ["NOVO", "OUTRO"]],
    ]);
  });
});
