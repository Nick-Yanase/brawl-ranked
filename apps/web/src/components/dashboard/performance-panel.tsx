import { lazy, Suspense, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PerformanceItem } from "./performance-item";

// A Recharts é pesada: só é baixada quando há gráfico para mostrar
const ResultsChart = lazy(() => import("./results-chart"));

const CHART_LIMIT = 8;
const LIST_LIMIT = 8;

/** Gráfico com os primeiros itens e, ao lado, a lista completa */
export function PerformancePanel({ title, items }: { title: string; items: PerformanceItem[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, LIST_LIMIT);

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Resultados</CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<Skeleton className="h-64" />}>
            <ResultsChart items={items.slice(0, CHART_LIMIT)} />
          </Suspense>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <ul className="grid gap-2">
            {visible.map((item) => (
              <PerformanceItem key={item.id} item={item} />
            ))}
          </ul>
          {items.length > LIST_LIMIT && (
            <Button variant="ghost" onClick={() => setExpanded((e) => !e)}>
              {expanded ? "Ver menos" : `Ver todos (${items.length})`}
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
