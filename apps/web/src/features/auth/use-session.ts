import type { Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { currentSession, supabase } from "@/lib/supabase";

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Sessão salva de uma visita anterior
    currentSession().then((saved) => {
      setSession(saved);
      setLoading(false);
    });
    // Login, logout e renovação de token daqui para frente
    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
      // Sem internet o evento inicial vem sem sessão mesmo com o usuário logado: quem decide é a leitura acima
      if (event === "INITIAL_SESSION" && !newSession) return;
      setSession(newSession);
      setLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return { session, loading };
}
