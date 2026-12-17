import { winRate } from "@brawl/shared";
import { cn } from "cn";
import { type LucideIcon, Map as MapIcon, Swords, Trophy } from "lucide-react";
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
    <div className="grid gap-5">
      <div className="grid gap-1">
        <h1 className="game-text text-3xl break-words">{profile?.name}</h1>
        <p className="text-sm text-muted-foreground">
          <span className="font-heading tracking-wide text-highlight">{profile?.playerTag}</span>
          {" · "}
          {profile?.lastSyncedAt
            ? `Sincronizado em ${dateTime.format(new Date(profile.lastSyncedAt))}`
            : "Partidas ainda não sincronizadas"}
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
            <dl className="grid gap-2 sm:grid-cols-3">
              <Stat icon={Swords} tone="blue" label="Partidas" value={String(total.games)} />
              <Stat
                icon={Trophy}
                tone="green"
                label="Vitórias"
                value={`${Math.round(winRate(total) * 100)}%`}
              />
              <Stat
                icon={MapIcon}
                tone="yellow"
                label="Mapas"
                value={String(stats?.maps.length ?? 0)}
              />
            </dl>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

const tones = {
  blue: { tile: "bg-[#2574ff]", label: "text-[#9cc4ff]" },
  green: { tile: "bg-[#02b307]", label: "text-[#98fe98]" },
  yellow: { tile: "bg-[#efa709]", label: "text-[#ffc11e]" },
} as const;

/** Linha no estilo do painel de atributos do jogo: ícone colorido, rótulo e valor */
function Stat({
  icon: Icon,
  tone,
  label,
  value,
}: {
  icon: LucideIcon;
  tone: keyof typeof tones;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-sm bg-bar p-1.5 pr-4 text-white">
      <div
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-sm border-2 border-black",
          tones[tone].tile,
        )}
      >
        <Icon className="size-6 drop-shadow-[0_2px_0_#000]" strokeWidth={2.5} />
      </div>
      <div className="grid">
        <dt className={cn("font-heading text-sm tracking-wide uppercase", tones[tone].label)}>
          {label}
        </dt>
        <dd className="game-text text-2xl leading-tight">{value}</dd>
      </div>
    </div>
  );
}
