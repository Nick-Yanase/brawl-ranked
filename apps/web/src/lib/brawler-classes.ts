import type { CatalogResponse } from "@brawl/shared";

type Brawler = CatalogResponse["brawlers"][number];
export type BrawlerGroup = { label: string; brawlers: Brawler[] };

/** Nome da classe na BrawlAPI → nome no jogo em português, na ordem em que aparecem na tela */
const classes = new Map([
  ["Tank", "Tanque"],
  ["Assassin", "Algoz"],
  ["Damage Dealer", "Destruidor"],
  ["Marksman", "Tiro Preciso"],
  ["Artillery", "Detonador"],
  ["Controller", "Controle"],
  ["Support", "Suporte"],
]);
const OTHERS = "Outros";

/** Separa por classe, em ordem alfabética. Sem classe conhecida (ex.: recém-lançado) vai para "Outros" */
export function groupByClass(brawlers: Brawler[]): BrawlerGroup[] {
  const groups = new Map<string, Brawler[]>(
    [...classes.values(), OTHERS].map((label) => [label, []]),
  );
  for (const brawler of [...brawlers].sort((a, b) => a.name.localeCompare(b.name))) {
    const label = (brawler.class && classes.get(brawler.class)) || OTHERS;
    groups.get(label)?.push(brawler);
  }
  return [...groups]
    .map(([label, items]) => ({ label, brawlers: items }))
    .filter((group) => group.brawlers.length > 0);
}
