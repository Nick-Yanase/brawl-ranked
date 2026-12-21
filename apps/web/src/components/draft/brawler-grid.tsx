import { useState } from "react";
import { EntityImage } from "@/components/entity-image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { DRAFT_LIMITS, type DraftGroup, useDraftStore } from "@/features/data/draft-store";
import { useCatalog } from "@/features/data/queries";
import { groupByClass } from "@/lib/brawler-classes";
import { matchesSearch } from "@/lib/search";

const titles: Record<DraftGroup, string> = {
  bans: "Escolha os banidos",
  allies: "Escolha para o seu time",
  enemies: "Escolha para os inimigos",
};

/** Todos os brawlers, separados por classe; tocar coloca no grupo ativo */
export function BrawlerGrid() {
  const { data, isLoading, isFetching, refetch } = useCatalog();
  const { bans, allies, enemies, active, pick } = useDraftStore();
  const [search, setSearch] = useState("");

  const visible = (data?.brawlers ?? []).filter((b) => matchesSearch(b.name, search));
  const taken = new Set([...bans, ...allies, ...enemies]);
  const full = { bans, allies, enemies }[active].length >= DRAFT_LIMITS[active];

  function handlePick(brawlerId: number) {
    pick(active, brawlerId);
    setSearch("");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 aria-live="polite">{titles[active]}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-5">
        <Input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar brawler"
          aria-label="Buscar brawler"
        />
        {isLoading && <Skeleton className="h-64" />}
        {!isLoading && !data && (
          <div className="flex flex-wrap items-center gap-3">
            <p>Não foi possível carregar os brawlers.</p>
            <Button size="sm" onClick={() => refetch()} disabled={isFetching}>
              Tentar de novo
            </Button>
          </div>
        )}
        {data && visible.length === 0 && <p>Nenhum brawler com esse nome.</p>}
        {groupByClass(visible).map(({ label, brawlers }) => (
          <section key={label} aria-label={label} className="grid gap-2">
            <h3 className="flex items-baseline gap-2 border-b-2 border-black/30 pb-1 font-heading text-base tracking-wide uppercase">
              {label}
              <span className="text-sm text-muted-foreground">{brawlers.length}</span>
            </h3>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(4rem,1fr))] gap-2">
              {brawlers.map(({ id, name, imageUrl }) => (
                <button
                  key={id}
                  type="button"
                  disabled={full || taken.has(id)}
                  onClick={() => handlePick(id)}
                  className="grid min-w-0 cursor-pointer justify-items-center rounded-sm bg-bar p-1 text-white outline-none hover:brightness-125 focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-default disabled:opacity-35 disabled:grayscale"
                >
                  <EntityImage
                    name={name}
                    imageUrl={imageUrl}
                    className="aspect-square h-auto w-full"
                  />
                  <span className="w-full truncate pt-0.5 text-center font-heading text-xs">
                    {name}
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </CardContent>
    </Card>
  );
}
