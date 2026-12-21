import { createClient, type Session } from "@supabase/supabase-js";

// O link de email do Supabase volta com o resultado no # do endereço, e o createClient o apaga
// ao abrir a sessão. Por isso é lido antes.
const hash = new URLSearchParams(window.location.hash.slice(1));
export const emailLink = { type: hash.get("type"), failed: hash.has("error") };

const url = import.meta.env.VITE_SUPABASE_URL;
// Mesmo nome que o Supabase usa por padrão, definido aqui para a leitura em storedSession
const storageKey = `sb-${new URL(url).hostname.split(".")[0]}-auth-token`;

export const supabase = createClient(url, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, {
  auth: { storageKey },
});

const isSession = (value: unknown): value is Session =>
  typeof value === "object" &&
  value !== null &&
  "access_token" in value &&
  "user" in value &&
  typeof value.user === "object" &&
  value.user !== null &&
  "id" in value.user;

function storedSession(): Session | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    return isSession(value) ? value : null;
  } catch {
    return null;
  }
}

/**
 * Sessão deste aparelho, sem esperar a rede. Com o token vencido (1 hora), o getSession tenta renovar
 * antes de responder: sem internet, levaria até 30 segundos para dizer que não há sessão. A renovação
 * segue em segundo plano e, se for recusada, o onAuthStateChange avisa que a sessão acabou.
 */
export async function currentSession(): Promise<Session | null> {
  const stored = storedSession();
  // Um link de email pode estar trocando a sessão: aí vale a nova
  if (stored && !emailLink.type) return stored;
  const { data } = await supabase.auth.getSession();
  return data.session;
}
