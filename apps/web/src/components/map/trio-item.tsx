import type { TrioStat } from "@brawl/shared";
import { EntityImage } from "@/components/entity-image";
import { useCatalogLookup } from "@/features/data/queries";
import { formatGames, formatWinRate, trioIds } from "@/lib/format";

/** Linha de um time: os três brawlers, partidas e % de vitórias */
export function TrioItem({ trio }: { trio: TrioStat }) {
  const catalog = useCatalogLookup();
  const brawlers = trioIds(trio.trioKey).map((id) => {
    const info = catalog.brawlers.get(id);
    return { id, name: info?.name ?? `Brawler ${id}`, imageUrl: info?.imageUrl ?? null };
  });

  return (
    <li className="flex items-center gap-3 rounded-sm bg-bar p-1.5 pr-3 text-white">
      <div className="flex shrink-0 gap-1">
        {brawlers.map(({ id, name, imageUrl }) => (
          <EntityImage key={id} name={name} imageUrl={imageUrl} className="size-12" />
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-xs leading-tight">
          {brawlers.map((b) => b.name).join(", ")}
        </p>
        <p className="text-xs text-[#c3c9ec]">{formatGames(trio.games)}</p>
      </div>
      <p className="game-text text-xl">{formatWinRate(trio)}</p>
    </li>
  );
}
