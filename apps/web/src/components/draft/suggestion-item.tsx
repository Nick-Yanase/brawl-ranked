import type { DraftSuggestion } from "@brawl/shared";
import { EntityImage } from "@/components/entity-image";
import { useCatalogLookup } from "@/features/data/queries";
import { formatGames, formatSignedPercent, formatWinRate } from "@/lib/format";

/** Um brawler sugerido; tocar coloca no seu time */
export function SuggestionItem({
  suggestion,
  onPick,
}: {
  suggestion: DraftSuggestion;
  onPick: () => void;
}) {
  const { brawlerId, games, counterScore } = suggestion;
  const info = useCatalogLookup().brawlers.get(brawlerId);
  const name = info?.name ?? `Brawler ${brawlerId}`;
  const hasAdvantage = Math.round(counterScore * 100) !== 0;

  return (
    <li className="snap-start">
      <button
        type="button"
        onClick={onPick}
        className="grid h-full w-full cursor-pointer content-start justify-items-center gap-0.5 rounded-sm bg-bar p-2 text-center text-white outline-none hover:brightness-125 focus-visible:ring-3 focus-visible:ring-ring"
      >
        <EntityImage name={name} imageUrl={info?.imageUrl ?? null} className="size-14" />
        <span className="w-full truncate font-heading text-sm tracking-wide">{name}</span>
        <span className="game-text text-xl leading-tight">{formatWinRate(suggestion)}</span>
        <span className="text-xs text-[#c3c9ec]">{formatGames(games)}</span>
        {hasAdvantage && (
          <span
            className={
              counterScore > 0
                ? "text-xs leading-tight text-[#7dff82]"
                : "text-xs leading-tight text-[#ff9d95]"
            }
          >
            {formatSignedPercent(counterScore)} contra os inimigos
          </span>
        )}
      </button>
    </li>
  );
}
