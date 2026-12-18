import {
  Bar,
  BarChart,
  BarStack,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { PerformanceItem } from "@/components/performance-item";
import { formatWinRate } from "@/lib/format";
import { ResultsTooltip } from "./results-tooltip";

const ROW_HEIGHT = 36;
const AXIS_HEIGHT = 30;
const NAME_WIDTH = 116;
const NAME_LENGTH = 16;

// O contorno na cor do card abre um respiro entre os dois segmentos
const barStyle = {
  barSize: 20,
  stroke: "var(--card)",
  strokeWidth: 2,
  isAnimationActive: false,
} as const;
const labelStyle = {
  position: "right",
  offset: 8,
  fill: "var(--foreground)",
  stroke: "none",
  fontSize: 13,
  fontWeight: 600,
} as const;

const shorten = (name: string) =>
  name.length > NAME_LENGTH ? `${name.slice(0, NAME_LENGTH - 1).trimEnd()}…` : name;

/** Barras empilhadas: o comprimento é o número de partidas, para poucos jogos não parecerem muito */
export default function ResultsChart({ items }: { items: PerformanceItem[] }) {
  const data = items.map((item) => ({
    ...item,
    notWon: item.games - item.wins,
    rate: formatWinRate(item),
    // O segmento de derrotas com valor zero não é desenhado, então o rótulo vai no de vitórias
    fullWinRate: item.wins === item.games ? formatWinRate(item) : undefined,
  }));
  const names = new Map(items.map((item) => [item.id, item.name]));

  return (
    <div className="grid gap-3">
      <ul className="flex gap-4 text-sm">
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-xs bg-win" /> Vitórias
        </li>
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-xs bg-loss" /> Derrotas e empates
        </li>
      </ul>
      <ResponsiveContainer width="100%" height={data.length * ROW_HEIGHT + AXIS_HEIGHT}>
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 44, bottom: 0, left: 0 }}>
          <CartesianGrid horizontal={false} stroke="var(--foreground)" strokeOpacity={0.15} />
          <XAxis
            type="number"
            allowDecimals={false}
            height={AXIS_HEIGHT}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          />
          <YAxis
            type="category"
            dataKey="id"
            width={NAME_WIDTH}
            axisLine={false}
            tickLine={false}
            interval={0}
            tickFormatter={(id: number) => shorten(names.get(id) ?? String(id))}
            tick={{ fill: "var(--foreground)", fontSize: 13 }}
          />
          <Tooltip
            content={ResultsTooltip}
            cursor={{ fill: "var(--foreground)", fillOpacity: 0.08 }}
          />
          <BarStack radius={[0, 4, 4, 0]}>
            <Bar dataKey="wins" fill="var(--win)" {...barStyle}>
              <LabelList dataKey="fullWinRate" {...labelStyle} />
            </Bar>
            <Bar dataKey="notWon" fill="var(--loss)" {...barStyle}>
              <LabelList dataKey="rate" {...labelStyle} />
            </Bar>
          </BarStack>
        </BarChart>
      </ResponsiveContainer>
      <p className="text-xs text-muted-foreground">
        O tamanho da barra é o número de partidas, e o número ao lado é a % de vitórias.
      </p>
    </div>
  );
}
