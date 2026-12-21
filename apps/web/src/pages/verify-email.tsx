import { Mail } from "lucide-react";
import { Link, Navigate, useLocation } from "react-router";
import { MessageCard } from "@/components/auth/message-card";
import { ResendButton } from "@/components/auth/resend-button";
import { AuthShell } from "@/components/auth-shell";
import { resendConfirmation } from "@/features/auth/emails";
import { useSession } from "@/features/auth/use-session";

/** Quem abre esta tela passa o email. justSent: acabou de sair um email no cadastro */
export type VerifyEmailState = { email: string; justSent: boolean };

export function VerifyEmailPage() {
  const state = useLocation().state as VerifyEmailState | null;
  const { session } = useSession();

  // O link foi aberto em outra aba deste navegador
  if (session) return <Navigate to="/" replace />;
  if (!state) return <Navigate to="/login" replace />;

  return (
    <AuthShell>
      <MessageCard icon={Mail} title="Confirme seu email">
        <p>
          {state.justSent ? "Enviamos um link para " : "Falta confirmar o email "}
          <strong className="break-all">{state.email}</strong>.{" "}
          {state.justSent
            ? "Abra o email e toque no link para ativar sua conta."
            : "Abra o link que enviamos ou peça outro."}
        </p>
        <p className="text-sm text-muted-foreground">
          Não chegou? Veja no spam ou na lixeira. Se você já tem conta com este email, é só entrar.
        </p>
        <ResendButton justSent={state.justSent} onResend={() => resendConfirmation(state.email)} />
        <p className="text-center text-sm text-muted-foreground">
          <Link to="/signup" className="underline">
            Usar outro email
          </Link>
          {" · "}
          <Link to="/login" className="underline">
            Entrar
          </Link>
        </p>
      </MessageCard>
    </AuthShell>
  );
}
