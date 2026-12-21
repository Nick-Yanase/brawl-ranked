import { LogOut, RefreshCw } from "lucide-react";
import { Link, Outlet, ScrollRestoration } from "react-router";
import { toast } from "sonner";
import { Brand } from "@/components/brand";
import { FanNotice } from "@/components/fan-notice";
import { Button } from "@/components/ui/button";
import { signOut } from "@/features/auth/sign-out";
import { usePrefetchMapStats, useSync } from "@/features/data/queries";
import { ThemeToggle } from "@/features/theme/theme-toggle";
import { cn } from "@/lib/utils";

export function Layout() {
  const sync = useSync();
  usePrefetchMapStats();

  function handleSync() {
    sync.mutate(undefined, {
      onSuccess: (r) =>
        toast.success(r.newBattles > 0 ? `${r.newBattles} partidas novas` : "Nenhuma partida nova"),
      onError: (err) => toast.error(err.message),
    });
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b-2 border-black bg-bar text-white shadow-[0_3px_0_rgb(0_0_0/0.35)]">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2.5">
          <Link to="/" aria-label="Início" className="rounded-sm">
            <Brand />
          </Link>
          <div className="ml-auto flex items-center gap-2.5">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Sincronizar"
              title="Sincronizar partidas"
              onClick={handleSync}
              disabled={sync.isPending}
            >
              <RefreshCw className={cn(sync.isPending && "animate-spin")} />
            </Button>
            <ThemeToggle />
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Sair"
              title="Sair"
              onClick={() => signOut()}
            >
              <LogOut />
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl p-4">
        <Outlet />
      </main>
      <footer className="mx-auto max-w-5xl px-4 pt-2 pb-6">
        <FanNotice />
      </footer>
      <ScrollRestoration />
    </div>
  );
}
