import { MIN_SUGGESTION_GAMES, suggestPicks } from "@brawl/shared";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DRAFT_LIMITS, useDraftStore } from "@/features/data/draft-store";
import { useMapStats } from "@/features/data/queries";
import { formatDateTime } from "@/lib/format";
import { SuggestionItem } from "./suggestion-item";

/** Melhores escolhas para o seu time, recalculadas no aparelho a cada toque */
export function SuggestionsCard({ mapId }: { mapId: number }) {
  const { data, dataUpdatedAt, isLoading, isFetching, refetch } = useMapStats(mapId);
  const bans = useDraftStore((s) => s.bans);
  const allies = useDraftStore((s) => s.allies);
  const enemies = useDraftStore((s) => s.enemies);
  const pick = useDraftStore((s) => s.pick);

  const suggestions = useMemo(
    () => (data ? suggestPicks(data, { bans, allies, enemies }) : []),
    [data, bans, allies, enemies],
  );
  const teamFull = allies.length >= DRAFT_LIMITS.allies;

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>
          <h2>Sugestões para o seu time</h2>
        </CardTitle>
        {data && (
          <CardDescription>
            % de vitórias da comunidade neste mapa, em{" "}
            {formatDateTime(new Date(dataUpdatedAt).toISOString())}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        {isLoading && <Skeleton className="h-36" />}
        {!isLoading && !data && (
          <div className="flex flex-wrap items-center gap-3">
            <p>Não foi possível carregar os dados da comunidade.</p>
            <Button size="sm" onClick={() => refetch()} disabled={isFetching}>
              Tentar de novo
            </Button>
          </div>
        )}
        {data && teamFull && <p>Seu time está completo.</p>}
        {data && !teamFull && suggestions.length === 0 && (
          <p>
            Ainda não há dados suficientes: um brawler só é sugerido com {MIN_SUGGESTION_GAMES}{" "}
            partidas ou mais neste mapa.
          </p>
        )}
        {!teamFull && suggestions.length > 0 && (
          <ul className="grid snap-x auto-cols-[6.5rem] grid-flow-col gap-2 overflow-x-auto p-1 pb-2">
            {suggestions.map((suggestion) => (
              <SuggestionItem
                key={suggestion.brawlerId}
                suggestion={suggestion}
                onPick={() => pick("allies", suggestion.brawlerId)}
              />
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
