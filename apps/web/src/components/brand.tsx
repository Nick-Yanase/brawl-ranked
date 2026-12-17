import { cn } from "cn";

export function Brand({ size = "md", className }: { size?: "md" | "lg"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <img
        src="/logo.svg"
        alt=""
        className={size === "lg" ? "size-14" : "size-9"}
        width={64}
        height={64}
      />
      <span className={cn("game-text uppercase", size === "lg" ? "text-4xl" : "text-xl")}>
        Brawl Ranked
      </span>
    </span>
  );
}
