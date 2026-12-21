import type { UserMapStats } from "@brawl/shared";
import { useState } from "react";
import type { PerformanceItem } from "@/components/performance-item";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCatalogLookup } from "@/features/data/queries";
import { gameMode } from "@/lib/game-modes";
import {
  brawlerRows,
  mapRows,
  type PerformanceRow,
  type PerformanceSort,
  sortRows,
} from "@/lib/performance";
import { PerformancePanel } from "./performance-panel";

const sortOptions: { value: PerformanceSort; label: string; hint: string }[] = [
  { value: "games", label: "Mais jogados", hint: "Do que tem mais partidas para o que tem menos" },
  { value: "best", label: "Melhores", hint: "Considera a % de vitórias e o número de partidas" },
];

/** Desempenho nas ranqueadas, por mapa e por brawler */
export function PerformanceSection({ maps }: { maps: UserMapStats[] }) {
  const [sort, setSort] = useState<PerformanceSort>("games");
  const catalog = useCatalogLookup();

  const toMapItem = (row: PerformanceRow): PerformanceItem => {
    const info = catalog.maps.get(row.id);
    return {
      ...row,
      name: info?.name ?? `Mapa ${row.id}`,
      imageUrl: info?.imageUrl ?? null,
      mode: info ? gameMode(info.mode) : undefined,
      to: `/maps/${row.id}`,
    };
  };
  const toBrawlerItem = (row: PerformanceRow): PerformanceItem => {
    const info = catalog.brawlers.get(row.id);
    return {
      ...row,
      name: info?.name ?? `Brawler ${row.id}`,
      imageUrl: info?.imageUrl ?? null,
    };
  };

  if (catalog.isLoading) return <Skeleton className="h-80" />;

  return (
    <Tabs defaultValue="maps">
      <TabsList aria-label="Ver desempenho por">
        <TabsTrigger value="maps">Mapas</TabsTrigger>
        <TabsTrigger value="brawlers">Brawlers</TabsTrigger>
      </TabsList>

      <fieldset className="flex flex-wrap gap-3">
        <legend className="sr-only">Ordenar por</legend>
        {sortOptions.map(({ value, label, hint }) => (
          <Button
            key={value}
            size="sm"
            variant={sort === value ? "secondary" : "outline"}
            aria-pressed={sort === value}
            title={hint}
            onClick={() => setSort(value)}
          >
            {label}
          </Button>
        ))}
      </fieldset>

      <TabsContent value="maps">
        <PerformancePanel title="Mapas" items={sortRows(mapRows(maps), sort).map(toMapItem)} />
      </TabsContent>
      <TabsContent value="brawlers">
        <PerformancePanel
          title="Brawlers"
          items={sortRows(brawlerRows(maps), sort).map(toBrawlerItem)}
        />
      </TabsContent>
    </Tabs>
  );
}
