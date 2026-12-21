import { ChevronLeft } from "lucide-react";
import { Link, useParams } from "react-router";
import { DraftBoard } from "@/components/draft/draft-board";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDraftStore } from "@/features/data/draft-store";
import { useCatalogLookup, useMyStats } from "@/features/data/queries";
import { gameMode } from "@/lib/game-modes";

export function DraftPage() {
  const mapId = Number(useParams().mapId);
  const catalog = useCatalogLookup();
  const stats = useMyStats();
  const reset = useDraftStore((s) => s.reset);

  const info = catalog.maps.get(mapId);
  const found = info !== undefined || stats.data?.maps.some((m) => m.mapId === mapId);
  const loading = !found && (catalog.isLoading || stats.isLoading);

  if (loading) return <Skeleton className="h-96" />;
  if (!found) return <p>Mapa não encontrado.</p>;

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-3">
        <Button asChild variant="outline" size="sm">
          <Link to="/draft">
            <ChevronLeft /> Trocar mapa
          </Link>
        </Button>
        <Button variant="outline" size="sm" onClick={reset}>
          Limpar
        </Button>
      </div>
      <div>
        <h1 className="game-text text-2xl break-words uppercase">
          {info?.name ?? `Mapa ${mapId}`}
        </h1>
        {info && <p className="text-sm text-muted-foreground">{gameMode(info.mode).label}</p>}
      </div>
      <DraftBoard key={mapId} mapId={mapId} />
    </div>
  );
}
