import { Navigate, Outlet, useLocation } from "react-router";
import { AuthShell } from "@/components/auth-shell";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProfile } from "@/features/data/queries";
import { ApiError } from "@/lib/api";
import { signOut } from "./sign-out";
import { useSession } from "./use-session";

const Loading = () => (
  <div className="grid min-h-dvh place-content-center justify-items-center gap-3">
    <Brand size="lg" className="animate-pulse" />
    <p className="text-muted-foreground">Carregando…</p>
  </div>
);

/** Porta 1: precisa estar logado */
export function RequireAuth() {
  const { session, loading } = useSession();
  const location = useLocation();
  if (loading) return <Loading />;
  if (!session) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

/** Porta 2: precisa ter perfil (tag cadastrada) */
export function RequireProfile() {
  const { data, error, isPending, fetchStatus, isFetching, refetch } = useProfile();
  // Parado sem internet e sem nada salvo: segue para o aviso com "Tentar de novo"
  if (isPending && fetchStatus !== "paused") return <Loading />;
  if (error instanceof ApiError && error.code === "PROFILE_NOT_FOUND")
    return <Navigate to="/onboarding" replace />;
  if (!data) {
    return (
      <AuthShell>
        <Card>
          <CardHeader>
            <CardTitle>Algo deu errado</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <p>Não foi possível carregar seu perfil.</p>
            <Button onClick={() => refetch()} disabled={isFetching}>
              {isFetching ? "Carregando…" : "Tentar de novo"}
            </Button>
            <Button variant="ghost" onClick={() => signOut()}>
              Sair
            </Button>
          </CardContent>
        </Card>
      </AuthShell>
    );
  }
  return <Outlet />;
}
