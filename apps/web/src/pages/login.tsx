import { type FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { supabase } from "@/lib/supabase";
import type { VerifyEmailState } from "@/pages/verify-email";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setError(null);

    const email = String(form.get("email"));
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: String(form.get("password")),
    });

    setLoading(false);
    // Só vem com a senha certa, então não revela se o email tem conta
    if (error?.code === "email_not_confirmed") {
      const state: VerifyEmailState = { email, justSent: false };
      return navigate("/verify-email", { state });
    }
    if (error) return setError("Email ou senha incorretos");
    const from = (location.state as { from?: string } | null)?.from ?? "/";
    navigate(from, { replace: true });
  }

  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <CardTitle>Entrar</CardTitle>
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
                autoComplete="current-password"
                required
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={loading}>
              {loading ? "Entrando…" : "Entrar"}
            </Button>
            <Link to="/forgot-password" className="text-center text-sm underline">
              Esqueci minha senha
            </Link>
            <p className="text-center text-sm text-muted-foreground">
              Não tem conta?{" "}
              <Link to="/signup" className="underline">
                Cadastre-se
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
