import type { BrawlerStat, TrioStat } from "@brawl/shared";
import { ExpandableList } from "@/components/expandable-list";
import { PerformanceItem } from "@/components/performance-item";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCatalogLookup } from "@/features/data/queries";
import { sortRows } from "@/lib/performance";
import { TrioItem } from "./trio-item";

type Ranking<T> = { title: string; description: string; empty: string; items: T[] };

/** Brawlers e times de um mapa, dos melhores para os piores */
export function MapRankings({
  brawlers,
  trios,
}: {
  brawlers: Ranking<BrawlerStat>;
  trios: Ranking<TrioStat>;
}) {
  const catalog = useCatalogLookup();

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>{brawlers.title}</CardTitle>
          <CardDescription>{brawlers.description}</CardDescription>
        </CardHeader>
        <CardContent>
          {brawlers.items.length === 0 && <p>{brawlers.empty}</p>}
          <ExpandableList
            items={sortRows(brawlers.items, "best")}
            renderItem={({ brawlerId: id, games, wins }) => {
              const info = catalog.brawlers.get(id);
              const name = info?.name ?? `Brawler ${id}`;
              return (
                <PerformanceItem
                  key={id}
                  item={{ id, games, wins, name, imageUrl: info?.imageUrl ?? null }}
                />
              );
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{trios.title}</CardTitle>
          <CardDescription>{trios.description}</CardDescription>
        </CardHeader>
        <CardContent>
          {trios.items.length === 0 && <p>{trios.empty}</p>}
          <ExpandableList
            items={sortRows(trios.items, "best")}
            renderItem={(trio) => <TrioItem key={trio.trioKey} trio={trio} />}
          />
        </CardContent>
      </Card>
    </div>
  );
}
