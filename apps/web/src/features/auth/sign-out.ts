import { del } from "idb-keyval";
import { CACHE_KEY, queryClient } from "@/lib/query";
import { supabase } from "@/lib/supabase";

export async function signOut() {
  try {
    // "local" sai só deste aparelho e funciona mesmo sem internet
    await supabase.auth.signOut({ scope: "local" });
  } finally {
    // Limpa mesmo se o logout falhar (sem rede, por exemplo): os dados não podem ficar no aparelho
    queryClient.clear();
    await del(CACHE_KEY);
  }
}
