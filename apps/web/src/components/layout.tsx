import { LogOut, RefreshCw } from "lucide-react";
import { Link, Outlet } from "react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { signOut } from "@/features/auth/sign-out";
import { useProfile, useSync } from "@/features/data/queries";
import { ThemeToggle } from "@/features/theme/theme-toggle";
import { cn } from "@/lib/utils";

export function Layout() {
  const { data: profile } = useProfile();
  const sync = useSync();

  function handleSync() {
    sync.mutate(undefined, {
      onSuccess: (r) =>
        toast.success(r.newBattles > 0 ? `${r.newBattles} partidas novas` : "Nenhuma partida nova"),
      onError: (err) => toast.error(err.message),
    });
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-3">
          <Link to="/" className="font-semibold">
            Brawl Ranked
          </Link>
          <span className="text-sm text-muted-foreground">{profile?.playerTag}</span>
          <div className="ml-auto flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Sincronizar"
              onClick={handleSync}
              disabled={sync.isPending}
            >
              <RefreshCw className={cn("size-5", sync.isPending && "animate-spin")} />
            </Button>
            <ThemeToggle />
            <Button variant="ghost" size="icon" aria-label="Sair" onClick={() => signOut()}>
              <LogOut className="size-5" />
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl p-4">
        <Outlet />
      </main>
    </div>
  );
}
