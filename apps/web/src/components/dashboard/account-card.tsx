import { Crown, Swords, Trophy, Users } from "lucide-react";
import { Stat } from "@/components/stat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { usePlayer } from "@/features/data/queries";
import { formatNumber } from "@/lib/format";

// A Supercell nem sempre envia todos os campos
const numberOrDash = (value: number | undefined) =>
  value === undefined ? "—" : formatNumber(value);

/** Dados da conta, ao vivo da Supercell */
export function AccountCard() {
  const { data: player, isPending, isFetching, refetch } = usePlayer();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sua conta</CardTitle>
      </CardHeader>
      <CardContent>
        {isPending && <Skeleton className="h-32 sm:h-14" />}
        {!isPending && !player && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p>Não foi possível carregar os dados da sua conta.</p>
            <Button size="sm" onClick={() => refetch()} disabled={isFetching}>
              Tentar de novo
            </Button>
          </div>
        )}
        {player && (
          <dl className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            <Stat
              icon={Trophy}
              tone="yellow"
              label="Troféus"
              value={numberOrDash(player.trophies)}
            />
            <Stat
              icon={Crown}
              tone="purple"
              label="Recorde"
              value={numberOrDash(player.highestTrophies)}
            />
            <Stat
              icon={Swords}
              tone="blue"
              label="Vitórias 3v3"
              value={numberOrDash(player["3vs3Victories"])}
            />
            <Stat
              icon={Users}
              tone="green"
              label="Brawlers"
              value={numberOrDash(player.brawlers?.length)}
            />
          </dl>
        )}
      </CardContent>
    </Card>
  );
}
