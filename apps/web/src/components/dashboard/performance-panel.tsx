import { lazy, Suspense } from "react";
import { ExpandableList } from "@/components/expandable-list";
import { PerformanceItem } from "@/components/performance-item";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

// A Recharts é pesada: só é baixada quando há gráfico para mostrar
const ResultsChart = lazy(() => import("./results-chart"));

const CHART_LIMIT = 8;

/** Gráfico com os primeiros itens e, ao lado, a lista completa */
export function PerformancePanel({ title, items }: { title: string; items: PerformanceItem[] }) {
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
        <CardContent>
          <ExpandableList
            items={items}
            renderItem={(item) => <PerformanceItem key={item.id} item={item} />}
          />
        </CardContent>
      </Card>
    </div>
  );
}
