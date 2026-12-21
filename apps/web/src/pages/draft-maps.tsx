import { ChevronLeft } from "lucide-react";
import { Link } from "react-router";
import { MapPicker } from "@/components/draft-maps/map-picker";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCatalog, useMyStats } from "@/features/data/queries";

export function DraftMapsPage() {
  const catalog = useCatalog();
  const stats = useMyStats();
  const loading = catalog.isLoading || stats.isLoading;

  return (
    <div className="grid gap-4">
      <Button asChild variant="outline" size="sm" className="justify-self-start">
        <Link to="/">
          <ChevronLeft /> Voltar
        </Link>
      </Button>
      <h1 className="game-text text-2xl uppercase">Escolha o mapa do draft</h1>

      {loading && <Skeleton className="h-96" />}
      {!loading && !catalog.data && (
        <div className="flex flex-wrap items-center gap-3">
          <p>Não foi possível carregar os mapas.</p>
          <Button size="sm" onClick={() => catalog.refetch()} disabled={catalog.isFetching}>
            Tentar de novo
          </Button>
        </div>
      )}
      {!loading && catalog.data && (
        <MapPicker maps={catalog.data.maps} played={stats.data?.maps ?? []} />
      )}
    </div>
  );
}
