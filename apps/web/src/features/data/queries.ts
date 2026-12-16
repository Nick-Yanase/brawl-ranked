import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError, api } from "@/lib/api";

export const keys = {
  profile: ["profile"],
  myStats: ["my-stats"],
} as const;

export const useProfile = () =>
  useQuery({
    queryKey: keys.profile,
    queryFn: api.getProfile,
    // Perfil não criado: não adianta tentar de novo
    retry: (count, err) =>
      !(err instanceof ApiError && err.code === "PROFILE_NOT_FOUND") && count < 1,
  });

export const useMyStats = () => useQuery({ queryKey: keys.myStats, queryFn: api.getMyStats });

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
