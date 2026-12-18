import { DAY, MINUTE } from "@brawl/shared";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { ApiError, api } from "@/lib/api";

export const keys = {
  profile: ["profile"],
  player: ["player"],
  myStats: ["my-stats"],
  catalog: ["catalog"],
  mapStats: (mapId: number) => ["map-stats", mapId],
} as const;

export const useProfile = () =>
  useQuery({
    queryKey: keys.profile,
    queryFn: api.getProfile,
    // Perfil não criado: não adianta tentar de novo
    retry: (count, err) =>
      !(err instanceof ApiError && err.code === "PROFILE_NOT_FOUND") && count < 1,
  });

export const usePlayer = () => useQuery({ queryKey: keys.player, queryFn: api.getPlayer });

export const useMyStats = () => useQuery({ queryKey: keys.myStats, queryFn: api.getMyStats });

/** Estatísticas de todos os jogadores num mapa. Só mudam quando o cron roda */
export const useMapStats = (mapId: number) =>
  useQuery({
    queryKey: keys.mapStats(mapId),
    queryFn: () => api.getMapStats(mapId),
    staleTime: 30 * MINUTE,
  });

export const useCatalog = () =>
  useQuery({ queryKey: keys.catalog, queryFn: api.getCatalog, staleTime: DAY });

/** Nome e imagem por id, ex.: lookup.brawlers.get(16000000) */
export function useCatalogLookup() {
  const { data, isPending } = useCatalog();
  return useMemo(
    () => ({
      isPending,
      brawlers: new Map(data?.brawlers.map((b) => [b.id, b])),
      maps: new Map(data?.maps.map((m) => [m.id, m])),
    }),
    [data, isPending],
  );
}

export function useSync() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.sync,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.myStats });
      queryClient.invalidateQueries({ queryKey: keys.profile });
    },
  });
}
