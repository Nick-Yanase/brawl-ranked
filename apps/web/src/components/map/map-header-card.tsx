import type { WinStat } from "@brawl/shared";
import { Swords, Trophy } from "lucide-react";
import { EntityImage } from "@/components/entity-image";
import { Stat } from "@/components/stat";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber, formatWinRate } from "@/lib/format";
import { gameMode } from "@/lib/game-modes";

type MapInfo = { name: string; mode: string | null; imageUrl: string | null };

/** No estilo da janela de evento do jogo: mapa de um lado, modo e seus números do outro */
export function MapHeaderCard({ map, mine }: { map: MapInfo; mine: WinStat | undefined }) {
  const mode = map.mode ? gameMode(map.mode) : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1>{map.name}</h1>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-start gap-4 sm:gap-6">
        <EntityImage
          name={map.name}
          imageUrl={map.imageUrl}
          alt={`Mapa ${map.name}`}
          className="h-auto min-h-40 w-32 object-contain sm:w-52"
        />
        <div className="grid min-w-0 flex-1 gap-3">
          {mode && (
            <p
              className="game-text rounded-sm border-2 border-black px-3 py-1.5 text-lg leading-tight uppercase sm:text-2xl"
              style={{ backgroundColor: mode.color }}
            >
              {mode.label}
            </p>
          )}
          {mine ? (
            <dl className="grid gap-2 sm:grid-cols-2">
              <Stat icon={Swords} tone="blue" label="Partidas" value={formatNumber(mine.games)} />
              <Stat icon={Trophy} tone="green" label="Vitórias" value={formatWinRate(mine)} />
            </dl>
          ) : (
            <p>Você ainda não jogou ranqueada neste mapa.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
