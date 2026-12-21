import type { CatalogResponse, UserMapStats } from "@brawl/shared";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { draftMaps } from "@/lib/draft-maps";
import { rankedModes } from "@/lib/game-modes";
import { matchesSearch } from "@/lib/search";
import { MapTile } from "./map-tile";

const PAGE_SIZE = 24;

/** Busca e filtro por modo sobre os mapas da ranqueada */
export function MapPicker({
  maps,
  played,
}: {
  maps: CatalogResponse["maps"];
  played: UserMapStats[];
}) {
  const [search, setSearch] = useState("");
  const [mode, setMode] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const all = useMemo(() => draftMaps(maps, played), [maps, played]);
  const visible = all.filter(
    (m) => (mode === null || m.modeKey === mode) && matchesSearch(m.name, search),
  );

  return (
    <div className="grid gap-4">
      <Input
        type="search"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setLimit(PAGE_SIZE);
        }}
        placeholder="Buscar mapa"
        aria-label="Buscar mapa"
      />
      <fieldset className="flex flex-wrap gap-2.5">
        <legend className="sr-only">Filtrar por modo</legend>
        {[{ key: null, label: "Todos" }, ...rankedModes].map(({ key, label }) => (
          <Button
            key={label}
            size="sm"
            variant={mode === key ? "secondary" : "outline"}
            aria-pressed={mode === key}
            onClick={() => {
              setMode(key);
              setLimit(PAGE_SIZE);
            }}
          >
            {label}
          </Button>
        ))}
      </fieldset>
      {visible.length === 0 && <p>Nenhum mapa encontrado.</p>}
      <ul className="grid grid-cols-2 gap-3 min-[26rem]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6">
        {visible.slice(0, limit).map((map) => (
          <MapTile key={map.id} map={map} />
        ))}
      </ul>
      {visible.length > limit && (
        <Button
          variant="outline"
          className="justify-self-center"
          onClick={() => setLimit(limit + PAGE_SIZE)}
        >
          Ver mais
        </Button>
      )}
    </div>
  );
}
