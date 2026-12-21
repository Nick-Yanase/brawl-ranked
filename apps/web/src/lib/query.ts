import { DAY, MINUTE } from "@brawl/shared";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { QueryClient } from "@tanstack/react-query";
import { del, get, set } from "idb-keyval";
import { supabase } from "./supabase";

export const CACHE_KEY = "brawl-ranked-cache";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * MINUTE, // por 5 min, o dado em cache é usado sem nova requisição
      gcTime: 7 * DAY, // mantém em cache por 7 dias (precisa ser >= maxAge abaixo)
      networkMode: "offlineFirst",
      retry: 1,
    },
  },
});

/** Id do usuário logado neste aparelho. Lê a sessão salva, sem rede na maioria das vezes. */
async function currentUserId(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.user.id ?? null;
}

type CacheEntry = { owner: string; value: string };

export const persistOptions = {
  persister: createAsyncStoragePersister({
    key: CACHE_KEY,
    storage: {
      // O cache salvo leva o id do dono. Se outra conta entrar neste aparelho, ele é ignorado.
      getItem: async (key: string) => {
        const [entry, userId] = await Promise.all([get<CacheEntry>(key), currentUserId()]);
        return entry && userId && entry.owner === userId ? entry.value : null;
      },
      setItem: async (key: string, value: string) => {
        const owner = await currentUserId();
        // Uma gravação pendente pode chegar logo depois do "Sair": sem dono, nada fica no aparelho
        if (!owner) return del(key);
        const entry: CacheEntry = { owner, value };
        await set(key, entry);
      },
      removeItem: (key: string) => del(key),
    },
  }),
  maxAge: 7 * DAY,
  buster: "v3", // v3: os brawlers do catálogo passaram a ter classe. Mudem de novo se o formato dos dados mudar.
};

// Troca de conta sem "Sair" (a sessão expirou e outra pessoa entrou): descarta o cache em memória
let lastUserId: string | null = null;
supabase.auth.onAuthStateChange((_event, session) => {
  const userId = session?.user.id ?? null;
  if (userId && lastUserId && userId !== lastUserId) queryClient.clear();
  if (userId) lastUserId = userId;
});
