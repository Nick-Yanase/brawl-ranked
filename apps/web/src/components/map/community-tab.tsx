import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useMapStats } from "@/features/data/queries";
import { MapRankings } from "./map-rankings";

/** Resultados de todos os jogadores das partidas gravadas neste mapa */
export function CommunityTab({ mapId }: { mapId: number }) {
  const { data, isPending, isFetching, refetch } = useMapStats(mapId);

  if (isPending) return <Skeleton className="h-64" />;
  if (!data) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <p>Não foi possível carregar os dados da comunidade.</p>
        <Button size="sm" onClick={() => refetch()} disabled={isFetching}>
          Tentar de novo
        </Button>
      </div>
    );
  }

  return (
    <MapRankings
      brawlers={{
        title: "Melhores brawlers",
        description:
          "Ordem pela % de vitórias e pelo número de partidas, contando aliados e adversários",
        empty: "Ainda não há partidas gravadas neste mapa.",
        items: data.brawlers,
      }}
      trios={{
        title: "Melhores times",
        description: "Só times com 3 partidas ou mais",
        empty: "Nenhum time tem 3 partidas neste mapa ainda.",
        items: data.trios,
      }}
    />
  );
}
