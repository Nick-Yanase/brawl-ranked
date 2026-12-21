import { Link } from "react-router";
import { AccountCard } from "@/components/dashboard/account-card";
import { PerformanceSection } from "@/components/dashboard/performance-section";
import { RankedSummaryCard } from "@/components/dashboard/ranked-summary-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useMyStats, useProfile } from "@/features/data/queries";
import { formatDateTime } from "@/lib/format";

export function DashboardPage() {
  const { data: profile } = useProfile();
  const { data: stats, isPending, isFetching, refetch } = useMyStats();

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid min-w-0 gap-1">
          <h1 className="game-text text-3xl break-words">{profile?.name}</h1>
          <p className="text-sm text-muted-foreground">
            <span className="font-heading tracking-wide text-highlight">{profile?.playerTag}</span>
            {" · "}
            {profile?.lastSyncedAt
              ? `Sincronizado em ${formatDateTime(profile.lastSyncedAt)}`
              : "Partidas ainda não sincronizadas"}
          </p>
        </div>
        <Button asChild>
          <Link to="/draft">Abrir draft</Link>
        </Button>
      </div>

      <AccountCard />

      {isPending && <Skeleton className="h-40" />}
      {!isPending && !stats && (
        <div className="flex flex-wrap items-center gap-3">
          <p>Não foi possível carregar suas estatísticas.</p>
          <Button size="sm" onClick={() => refetch()} disabled={isFetching}>
            Tentar de novo
          </Button>
        </div>
      )}
      {stats && <RankedSummaryCard stats={stats} />}
      {stats && stats.maps.length > 0 && <PerformanceSection maps={stats.maps} />}
    </div>
  );
}
