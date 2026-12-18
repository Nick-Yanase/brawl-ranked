import type { WinStat } from "@brawl/shared";
import { formatGames, formatWinRate } from "@/lib/format";

export type PerformanceItem = WinStat & {
  id: number;
  name: string;
  imageUrl: string | null;
  mode?: { label: string; color: string };
};

/** Linha da lista: imagem, nome, modo (nos mapas), partidas e % de vitórias */
export function PerformanceItem({ item }: { item: PerformanceItem }) {
  const { name, imageUrl, mode } = item;

  return (
    <li className="flex items-center gap-3 rounded-sm bg-bar p-1.5 pr-3 text-white">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          width={48}
          height={48}
          loading="lazy"
          className="size-12 shrink-0 rounded-sm border-2 border-black bg-black/40 object-cover"
        />
      ) : (
        <div className="grid size-12 shrink-0 place-items-center rounded-sm border-2 border-black bg-black/40 font-heading">
          {name.slice(0, 2)}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate font-heading text-base tracking-wide">{name}</p>
        <p className="flex items-center gap-2 text-xs text-[#c3c9ec]">
          {mode && (
            <span className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full border border-black"
                style={{ backgroundColor: mode.color }}
              />
              {mode.label}
            </span>
          )}
          {mode && <span aria-hidden="true">·</span>}
          <span>{formatGames(item.games)}</span>
        </p>
      </div>
      <p className="game-text text-xl">{formatWinRate(item)}</p>
    </li>
  );
}
