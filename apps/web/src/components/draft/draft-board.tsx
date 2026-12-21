import { useEffect } from "react";
import { useDraftStore } from "@/features/data/draft-store";
import { BrawlerGrid } from "./brawler-grid";
import { PickGroup } from "./pick-group";
import { SuggestionsCard } from "./suggestions-card";

/** Banidos, os dois times, sugestões e a grade. O draft é apagado ao sair da tela */
export function DraftBoard({ mapId }: { mapId: number }) {
  const reset = useDraftStore((s) => s.reset);
  useEffect(() => reset, [reset]);

  return (
    <div className="grid gap-5">
      <div className="mx-auto grid w-full max-w-2xl gap-3">
        <PickGroup group="bans" className="w-full max-w-md justify-self-center" />
        <div className="relative grid grid-cols-2 gap-3 sm:gap-10">
          <PickGroup group="allies" />
          <PickGroup group="enemies" />
          <span
            aria-hidden="true"
            className="game-text pointer-events-none absolute inset-0 m-auto hidden size-fit text-2xl sm:block"
          >
            VS
          </span>
        </div>
      </div>
      <SuggestionsCard mapId={mapId} />
      <BrawlerGrid />
    </div>
  );
}
