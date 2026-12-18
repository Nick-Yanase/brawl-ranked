import type { MeStatsResponse } from "@brawl/shared";
import { Map as MapIcon, Swords, Trophy } from "lucide-react";
import { Stat } from "@/components/stat";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber, formatWinRate } from "@/lib/format";
import { sumStats } from "@/lib/performance";

export function RankedSummaryCard({ stats }: { stats: MeStatsResponse }) {
  const total = sumStats(stats.maps);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Suas ranqueadas</CardTitle>
      </CardHeader>
      <CardContent>
        {total.games === 0 ? (
          <p>Nenhuma ranqueada encontrada. Jogue uma partida e sincronize.</p>
        ) : (
          <dl className="grid gap-2 sm:grid-cols-3">
            <Stat icon={Swords} tone="blue" label="Partidas" value={formatNumber(total.games)} />
            <Stat icon={Trophy} tone="green" label="Vitórias" value={formatWinRate(total)} />
            <Stat
              icon={MapIcon}
              tone="yellow"
              label="Mapas"
              value={formatNumber(stats.maps.length)}
            />
          </dl>
        )}
      </CardContent>
    </Card>
  );
}
