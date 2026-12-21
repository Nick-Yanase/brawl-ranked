import type { AuthError } from "@supabase/supabase-js";
import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { InvalidLinkCard } from "@/components/auth/invalid-link-card";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/features/auth/use-session";
import { supabase } from "@/lib/supabase";

function errorMessage({ code }: AuthError): string {
  if (code === "same_password") return "A nova senha precisa ser diferente da atual.";
  if (code === "weak_password") return "Senha fraca: use pelo menos 8 caracteres";
  return "Não foi possível salvar a senha. Tente de novo.";
}

/** Chega aqui já com a sessão aberta pelo link do email */
export function ResetPasswordPage() {
  const navigate = useNavigate();
  const { session, loading } = useSession();
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password"));
    setSaving(true);
    setError(null);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (error) return setError(errorMessage(error));
    toast.success("Senha alterada");
    navigate("/", { replace: true });
  }

  if (loading) {
    return (
      <AuthShell>
        <Skeleton className="h-64" />
      </AuthShell>
    );
  }
  if (!session) {
    return (
      <AuthShell>
        <InvalidLinkCard recovery />
      </AuthShell>
    );
  }
  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <CardTitle>Nova senha</CardTitle>
          <CardDescription className="break-all">{session.user.email}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="password">Nova senha, com 8 caracteres ou mais</Label>
              <PasswordInput
                id="password"
                name="password"
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={saving}>
              {saving ? "Salvando…" : "Salvar senha"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
