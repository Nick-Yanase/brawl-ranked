import { type AuthError, isAuthApiError } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

/** Para onde os links dos emails levam. Precisa estar em Redirect URLs, no painel do Supabase */
export const emailLinkUrl = () => `${window.location.origin}/auth/confirm`;

export const EMAIL_LIMIT_MESSAGE =
  "Muitos emails enviados agora. Espere alguns minutos e tente de novo.";
const FAILURE_MESSAGE = "Não foi possível enviar o email. Confira a internet e tente de novo.";

function errorMessage(error: AuthError | null): string | null {
  if (!error) return null;
  return error.code === "over_email_send_rate_limit" ? EMAIL_LIMIT_MESSAGE : FAILURE_MESSAGE;
}

/** Devolve a mensagem de erro, ou null se deu certo */
export async function resendConfirmation(email: string): Promise<string | null> {
  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: emailLinkUrl() },
  });
  return errorMessage(error);
}

/** Devolve a mensagem de erro, ou null se deu certo */
export async function sendPasswordReset(email: string): Promise<string | null> {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: emailLinkUrl(),
  });
  // Uma recusa do Supabase (4xx) só acontece com email cadastrado: mostrar revelaria quem tem conta
  if (error && isAuthApiError(error) && error.status < 500) return null;
  return errorMessage(error);
}
