import {
  type ApiErrorBody,
  type CatalogResponse,
  type CommunityMapStats,
  type ErrorCode,
  HttpError,
  type MeStatsResponse,
  type PlayerResponse,
  type ProfileInput,
  type ProfileResponse,
} from "@brawl/shared";
import { supabase } from "./supabase";

export class ApiError extends HttpError {
  readonly code: ErrorCode;
  constructor(status: number, code: ErrorCode, message: string) {
    super(status, message);
    this.code = code;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  // O getSession insistiria por até 30 segundos em renovar um token vencido
  if (!navigator.onLine) throw new Error("Você está sem internet");
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  // Parte dos headers de init, para nenhum header passado por quem chamou se perder
  const headers = new Headers(init.headers);
  if (init.body) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(`${import.meta.env.VITE_API_URL}${path}`, { ...init, headers });

  const body: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    const err = body as Partial<ApiErrorBody> | null;
    throw new ApiError(res.status, err?.code ?? "INTERNAL", err?.error ?? `Erro ${res.status}`);
  }
  return body as T;
}

export const api = {
  getProfile: () => request<ProfileResponse>("/me"),
  createProfile: (input: ProfileInput) =>
    request<ProfileResponse>("/me/profile", { method: "POST", body: JSON.stringify(input) }),
  getPlayer: () => request<PlayerResponse>("/me/player"),
  sync: () => request<{ ranked: number; newBattles: number }>("/me/sync", { method: "POST" }),
  getMyStats: () => request<MeStatsResponse>("/me/stats"),
  getMapStats: (mapId: number) => request<CommunityMapStats>(`/maps/${mapId}/stats`),
  getCatalog: () => request<CatalogResponse>("/catalog"),
};
