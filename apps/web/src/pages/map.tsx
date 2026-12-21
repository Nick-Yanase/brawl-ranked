import { ChevronLeft } from "lucide-react";
import { Link, useParams } from "react-router";
import { CommunityTab } from "@/components/map/community-tab";
import { MapHeaderCard } from "@/components/map/map-header-card";
import { MapRankings } from "@/components/map/map-rankings";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCatalogLookup, useMyStats } from "@/features/data/queries";

export function MapPage() {
  const mapId = Number(useParams().mapId);
  const catalog = useCatalogLookup();
  const stats = useMyStats();

  const info = catalog.maps.get(mapId);
  const mine = stats.data?.maps.find((m) => m.mapId === mapId);
  const found = info !== undefined || mine !== undefined;
  const loading = catalog.isPending || stats.isPending;

  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between gap-3">
        <Button asChild variant="outline" size="sm">
          <Link to="/">
            <ChevronLeft /> Voltar
          </Link>
        </Button>
        {found && (
          <Button asChild size="sm">
            <Link to={`/draft/${mapId}`}>Abrir draft</Link>
          </Button>
        )}
      </div>

      {loading && <Skeleton className="h-64" />}
      {!loading && !stats.data && (
        <div className="flex flex-wrap items-center gap-3">
          <p>Não foi possível carregar suas estatísticas.</p>
          <Button size="sm" onClick={() => stats.refetch()} disabled={stats.isFetching}>
            Tentar de novo
          </Button>
        </div>
      )}
      {!loading && stats.data && !found && <p>Mapa não encontrado.</p>}
      {!loading && stats.data && found && (
        <>
          <MapHeaderCard
            map={{
              name: info?.name ?? `Mapa ${mapId}`,
              mode: info?.mode ?? null,
              imageUrl: info?.imageUrl ?? null,
            }}
            mine={mine}
          />
          <Tabs defaultValue={mine ? "me" : "community"}>
            <TabsList aria-label="Ver resultados de">
              <TabsTrigger value="me">Você</TabsTrigger>
              <TabsTrigger value="community">Comunidade</TabsTrigger>
            </TabsList>
            <TabsContent value="me">
              <MapRankings
                brawlers={{
                  title: "Seus brawlers",
                  description: "Os que você usou neste mapa",
                  empty: "Você ainda não jogou ranqueada neste mapa.",
                  items: mine?.brawlers ?? [],
                }}
                trios={{
                  title: "Seus times",
                  description: "Você e seus dois aliados",
                  empty: "Você ainda não jogou ranqueada neste mapa.",
                  items: mine?.trios ?? [],
                }}
              />
            </TabsContent>
            <TabsContent value="community">
              <CommunityTab mapId={mapId} />
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
}
