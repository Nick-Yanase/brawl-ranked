import type { ReactNode } from "react";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4">
      <h2 className="game-text text-xl uppercase">{title}</h2>
      {children}
    </section>
  );
}
