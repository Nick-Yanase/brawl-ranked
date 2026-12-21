import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { EMAIL_LIMIT_MESSAGE, emailLinkUrl } from "@/features/auth/emails";
import { supabase } from "@/lib/supabase";
import type { VerifyEmailState } from "@/pages/verify-email";

export function SignupPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setError(null);

    const email = String(form.get("email"));
    const { data, error } = await supabase.auth.signUp({
      email,
      password: String(form.get("password")),
      // O link do email volta para este mesmo endereço (local ou produção)
      options: { emailRedirectTo: emailLinkUrl() },
    });

    setLoading(false);
    // Com a confirmação de email ligada, uma conta que já existe não vem como erro: o Supabase devolve
    // um usuário falso, sem identities, e não envia email
    if (error?.code === "user_already_exists" || data.user?.identities?.length === 0) {
      return setError("Já existe uma conta com este email. Toque em Entrar, logo abaixo.");
    }
    if (error?.code === "over_email_send_rate_limit") return setError(EMAIL_LIMIT_MESSAGE);
    if (error) {
      return setError(
        error.code === "weak_password"
          ? "Senha fraca: use pelo menos 8 caracteres"
          : "Não foi possível criar a conta. Confira os dados e tente de novo.",
      );
    }

    if (data.session) {
      navigate("/onboarding", { replace: true }); // confirmação de email desligada
    } else {
      const state: VerifyEmailState = { email, justSent: true };
      navigate("/verify-email", { state });
    }
  }

  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <CardTitle>Criar conta</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Senha</Label>
              <PasswordInput
                id="password"
                name="password"
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={loading}>
              {loading ? "Criando conta…" : "Criar conta"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Já tem conta?{" "}
              <Link to="/login" className="underline">
                Entrar
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
