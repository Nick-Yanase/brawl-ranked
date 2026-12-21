import { createClient } from "@supabase/supabase-js";

// O link de email do Supabase volta com o resultado no # do endereço, e o createClient o apaga
// ao abrir a sessão. Por isso é lido antes.
const hash = new URLSearchParams(window.location.hash.slice(1));
export const emailLink = { type: hash.get("type"), failed: hash.has("error") };

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
);
