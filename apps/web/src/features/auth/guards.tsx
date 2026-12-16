import { Navigate, Outlet, useLocation } from "react-router";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/features/data/queries";
import { ApiError } from "@/lib/api";
import { signOut } from "./sign-out";
import { useSession } from "./use-session";

const Loading = () => (
  <div className="grid min-h-dvh place-items-center text-muted-foreground">Carregando…</div>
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
  const { data, error, isPending, isFetching, refetch } = useProfile();
  if (isPending) return <Loading />;
  if (error instanceof ApiError && error.code === "PROFILE_NOT_FOUND")
    return <Navigate to="/onboarding" replace />;
  if (!data) {
    return (
      <main className="grid min-h-dvh place-content-center justify-items-center gap-4 p-4 text-center">
        <p>Não foi possível carregar seu perfil.</p>
        <div className="flex gap-2">
          <Button onClick={() => refetch()} disabled={isFetching}>
            {isFetching ? "Carregando…" : "Tentar de novo"}
          </Button>
          <Button variant="ghost" onClick={() => signOut()}>
            Sair
          </Button>
        </div>
      </main>
    );
  }
  return <Outlet />;
}
