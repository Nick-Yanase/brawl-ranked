import { winRate } from "@brawl/shared";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMyStats, useProfile } from "@/features/data/queries";

const dateTime = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" });

export function DashboardPage() {
  const { data: profile } = useProfile();
  const { data: stats, isPending } = useMyStats();

  const total = { games: 0, wins: 0 };
  for (const map of stats?.maps ?? []) {
    total.games += map.games;
    total.wins += map.wins;
  }

  return (
    <div className="grid gap-4">
      <div>
        <h1 className="text-2xl font-semibold">{profile?.name}</h1>
        <p className="text-sm text-muted-foreground">
          {profile?.lastSyncedAt
            ? `Última sincronização: ${dateTime.format(new Date(profile.lastSyncedAt))}`
            : "Suas partidas ainda não foram sincronizadas"}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Suas ranqueadas</CardTitle>
        </CardHeader>
        <CardContent>
          {isPending && <p className="text-muted-foreground">Carregando…</p>}
          {!isPending && !stats && <p>Não foi possível carregar suas estatísticas.</p>}
          {stats && total.games === 0 && (
            <p>Nenhuma ranqueada encontrada. Jogue uma partida e sincronize.</p>
          )}
          {total.games > 0 && (
            <dl className="grid grid-cols-3 gap-4">
              <Stat label="Partidas" value={String(total.games)} />
              <Stat label="Vitórias" value={`${Math.round(winRate(total) * 100)}%`} />
              <Stat label="Mapas" value={String(stats?.maps.length ?? 0)} />
            </dl>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-2xl font-semibold">{value}</dd>
    </div>
  );
}
