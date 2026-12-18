import type { TooltipContentProps } from "recharts";
import type { PerformanceItem } from "@/components/performance-item";
import { formatGames, formatWinRate } from "@/lib/format";

export function ResultsTooltip({ active, payload }: TooltipContentProps) {
  const item: PerformanceItem | undefined = payload[0]?.payload;
  if (!active || !item) return null;

  return (
    <div className="rounded-sm border-2 border-black bg-bar px-3 py-2 text-sm text-white">
      <p className="font-heading tracking-wide">{item.name}</p>
      <p>
        {item.wins} {item.wins === 1 ? "vitória" : "vitórias"} em {formatGames(item.games)} ·{" "}
        {formatWinRate(item)}
      </p>
    </div>
  );
}
