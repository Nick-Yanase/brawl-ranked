import type { WinStat } from "@brawl/shared";
import { cn } from "cn";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { EntityImage } from "@/components/entity-image";
import { formatGames, formatWinRate } from "@/lib/format";

export type PerformanceItem = WinStat & {
  id: number;
  name: string;
  imageUrl: string | null;
  mode?: { label: string; color: string };
  to?: string;
};

const rowClass = "flex items-center gap-3 rounded-sm bg-bar p-1.5 pr-3 text-white";

/** Linha da lista: imagem, nome, modo (nos mapas), partidas e % de vitórias. Com `to`, vira link */
export function PerformanceItem({ item }: { item: PerformanceItem }) {
  const { name, imageUrl, mode, to } = item;

  const content = (
    <>
      <EntityImage name={name} imageUrl={imageUrl} className="size-12" />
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
    </>
  );

  if (!to) return <li className={rowClass}>{content}</li>;
  return (
    <li>
      <Link
        to={to}
        className={cn(
          rowClass,
          "pr-1.5 outline-none hover:brightness-125 focus-visible:ring-3 focus-visible:ring-ring",
        )}
      >
        {content}
        <ChevronRight aria-hidden="true" className="size-5 text-[#c3c9ec]" />
      </Link>
    </li>
  );
}
