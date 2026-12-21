import { Link } from "react-router";
import { EntityImage } from "@/components/entity-image";
import type { DraftMap } from "@/lib/draft-maps";
import { formatGames } from "@/lib/format";
import { gameMode } from "@/lib/game-modes";

/** Mapa da lista de escolha; tocar abre o draft dele */
export function MapTile({ map }: { map: DraftMap }) {
  const mode = gameMode(map.mode);

  return (
    <li>
      <Link
        to={`/draft/${map.id}`}
        className="grid h-full content-start overflow-hidden rounded-sm border-2 border-black bg-bar text-center text-white outline-none hover:brightness-125 focus-visible:ring-3 focus-visible:ring-ring"
      >
        <span
          className="game-text truncate border-b-2 border-black px-1 py-0.5 text-xs uppercase"
          style={{ backgroundColor: mode.color }}
        >
          {mode.label}
        </span>
        <EntityImage
          name={map.name}
          imageUrl={map.imageUrl}
          className="h-36 w-full rounded-none border-0 object-contain p-1.5"
        />
        <span className="px-1.5 pt-1.5 font-heading text-sm leading-tight tracking-wide">
          {map.name}
        </span>
        <span className="px-1.5 pb-1.5 text-xs text-[#c3c9ec]">
          {map.games > 0 && formatGames(map.games)}
        </span>
      </Link>
    </li>
  );
}
