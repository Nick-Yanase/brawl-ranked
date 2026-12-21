import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** Aviso das telas de conta: ícone, texto e os botões do que fazer em seguida */
export function MessageCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1>{title}</h1>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid size-16 place-items-center justify-self-center rounded-sm border-2 border-black bg-secondary text-white">
          <Icon aria-hidden="true" className="size-9" />
        </div>
        {children}
      </CardContent>
    </Card>
  );
}
