import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";

/** Lista que começa curta e abre inteira em "Ver todos" */
export function ExpandableList<T>({
  items,
  limit = 8,
  renderItem,
}: {
  items: T[];
  limit?: number;
  renderItem: (item: T) => ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="grid gap-3">
      <ul className="grid gap-2">{(expanded ? items : items.slice(0, limit)).map(renderItem)}</ul>
      {items.length > limit && (
        <Button variant="ghost" onClick={() => setExpanded((e) => !e)}>
          {expanded ? "Ver menos" : `Ver todos (${items.length})`}
        </Button>
      )}
    </div>
  );
}
