import { cn } from "cn";
import type { LucideIcon } from "lucide-react";

const tones = {
  blue: { tile: "bg-[#2574ff]", label: "text-[#9cc4ff]" },
  green: { tile: "bg-[#02b307]", label: "text-[#98fe98]" },
  yellow: { tile: "bg-[#efa709]", label: "text-[#ffc11e]" },
  red: { tile: "bg-[#e6311f]", label: "text-[#ffaaa2]" },
  purple: { tile: "bg-[#9b3df0]", label: "text-[#dcb5ff]" },
} as const;

/** Linha no estilo do painel de atributos do jogo: ícone colorido, rótulo e valor */
export function Stat({
  icon: Icon,
  tone,
  label,
  value,
}: {
  icon: LucideIcon;
  tone: keyof typeof tones;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-sm bg-bar p-1.5 sm:gap-3 sm:pr-4 text-white">
      <div
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-sm border-2 border-black",
          tones[tone].tile,
        )}
      >
        <Icon className="size-6 drop-shadow-[0_2px_0_#000]" strokeWidth={2.5} />
      </div>
      <div className="grid">
        <dt
          className={cn(
            "font-heading text-xs whitespace-nowrap uppercase sm:text-sm sm:tracking-wide",
            tones[tone].label,
          )}
        >
          {label}
        </dt>
        <dd className="game-text text-2xl leading-tight">{value}</dd>
      </div>
    </div>
  );
}
