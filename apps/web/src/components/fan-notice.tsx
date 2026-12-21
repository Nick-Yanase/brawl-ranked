import { cn } from "cn";

/** Aviso exigido pela Política de Conteúdo de Fãs da Supercell */
export function FanNotice({ className }: { className?: string }) {
  return (
    <p className={cn("text-center text-xs text-muted-foreground", className)}>
      Este material não é oficial e não é aprovado pela Supercell. Para mais informações, veja a{" "}
      <a
        href="https://supercell.com/en/fan-content-policy/pt/"
        target="_blank"
        rel="noreferrer"
        className="underline"
      >
        Política de Conteúdo de Fãs da Supercell
      </a>
      .
    </p>
  );
}
