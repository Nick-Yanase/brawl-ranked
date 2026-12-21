import { Mail } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Link } from "react-router";
import { MessageCard } from "@/components/auth/message-card";
import { ResendButton } from "@/components/auth/resend-button";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sendPasswordReset } from "@/features/auth/emails";

export function ForgotPasswordPage() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    setLoading(true);
    setError(null);
    const message = await sendPasswordReset(email);
    setLoading(false);
    if (message) return setError(message);
    setSentTo(email);
  }

  if (sentTo) {
    return (
      <AuthShell>
        <MessageCard icon={Mail} title="Veja seu email">
          <p>
            Se existir uma conta com <strong className="break-all">{sentTo}</strong>, você vai
            receber um link para criar uma nova senha.
          </p>
          <p className="text-sm text-muted-foreground">
            Não chegou em alguns minutos? Veja no spam ou na lixeira.
          </p>
          <ResendButton justSent onResend={() => sendPasswordReset(sentTo)} />
          <Button asChild variant="ghost">
            <Link to="/login">Voltar para entrar</Link>
          </Button>
        </MessageCard>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <CardTitle>Esqueci minha senha</CardTitle>
          <CardDescription>Enviamos um link para você criar uma nova.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={loading}>
              {loading ? "Enviando…" : "Enviar link"}
            </Button>
            <Button asChild variant="ghost">
              <Link to="/login">Voltar para entrar</Link>
            </Button>
          </form>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
