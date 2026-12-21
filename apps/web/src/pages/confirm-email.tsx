import { CircleCheck, KeyRound, Mail } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router";
import { InvalidLinkCard } from "@/components/auth/invalid-link-card";
import { MessageCard } from "@/components/auth/message-card";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/features/auth/use-session";
import { emailLink, supabase } from "@/lib/supabase";

/**
 * Destino dos links de email. O modelo do projeto traz ?token_hash=, validado só no toque do botão:
 * antivírus de email abrem os links sozinhos e gastariam o token. O modelo padrão do Supabase valida
 * antes de chegar aqui e já traz a sessão aberta.
 */
export function ConfirmEmailPage() {
  const [params] = useSearchParams();
  const { session, loading } = useSession();
  const [status, setStatus] = useState<"idle" | "checking" | "done" | "invalid">("idle");
  const [error, setError] = useState<string | null>(null);

  const tokenHash = params.get("token_hash");
  const recovery = (params.get("type") ?? emailLink.type) === "recovery";

  async function handleConfirm(token: string) {
    setStatus("checking");
    setError(null);
    const { error } = await supabase.auth.verifyOtp({
      token_hash: token,
      type: recovery ? "recovery" : "email",
    });
    if (!error) return setStatus("done");
    // Sem status 4xx o token não chegou a ser recusado (sem internet, por exemplo): dá para repetir
    if (error.status && error.status < 500) return setStatus("invalid");
    setStatus("idle");
    setError("Não foi possível confirmar. Confira a internet e tente de novo.");
  }

  const confirmed = tokenHash ? status === "done" : session !== null && !emailLink.failed;

  if (!tokenHash && loading) {
    return (
      <AuthShell>
        <Skeleton className="h-64" />
      </AuthShell>
    );
  }
  if (confirmed && recovery) return <Navigate to="/reset-password" replace />;
  if (confirmed) {
    return (
      <AuthShell>
        <MessageCard icon={CircleCheck} title="Email confirmado!">
          <p>Sua conta está ativa. Agora é só conectar sua tag do Brawl Stars.</p>
          <Button asChild variant="success">
            <Link to="/" replace>
              Continuar
            </Link>
          </Button>
        </MessageCard>
      </AuthShell>
    );
  }
  if (!tokenHash || status === "invalid") {
    return (
      <AuthShell>
        <InvalidLinkCard recovery={recovery} />
      </AuthShell>
    );
  }
  return (
    <AuthShell>
      <MessageCard
        icon={recovery ? KeyRound : Mail}
        title={recovery ? "Criar nova senha" : "Confirme seu email"}
      >
        <p>
          {recovery
            ? "Toque no botão para continuar e escolher uma nova senha."
            : "Falta só um toque para ativar sua conta."}
        </p>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button onClick={() => handleConfirm(tokenHash)} disabled={status === "checking"}>
          {status === "checking" ? "Confirmando…" : recovery ? "Continuar" : "Confirmar email"}
        </Button>
      </MessageCard>
    </AuthShell>
  );
}
