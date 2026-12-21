import { cn } from "cn";
import { Ban, Plus } from "lucide-react";
import { EntityImage } from "@/components/entity-image";
import { DRAFT_LIMITS, type DraftGroup, useDraftStore } from "@/features/data/draft-store";
import { useCatalogLookup } from "@/features/data/queries";

const groups: Record<DraftGroup, { label: string; color: string; columns: string }> = {
  bans: { label: "Banidos", color: "bg-bar", columns: "grid-cols-6" },
  allies: { label: "Seu time", color: "bg-win", columns: "grid-cols-3" },
  enemies: { label: "Inimigos", color: "bg-loss", columns: "grid-cols-3" },
};

const slotClass =
  "relative aspect-square w-full cursor-pointer rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-white";

/** Vagas de um grupo do draft. Vaga vazia escolhe o grupo; ocupada, remove o brawler */
export function PickGroup({ group, className }: { group: DraftGroup; className?: string }) {
  const { label, color, columns } = groups[group];
  const ids = useDraftStore((s) => s[group]);
  const active = useDraftStore((s) => s.active === group);
  const select = useDraftStore((s) => s.select);
  const remove = useDraftStore((s) => s.remove);
  const catalog = useCatalogLookup();

  const limit = DRAFT_LIMITS[group];
  const emptySlots = Array.from({ length: limit - ids.length }, (_, i) => ids.length + i + 1);

  return (
    <section
      aria-label={label}
      className={cn(
        "min-w-0 rounded-md border-2 border-black p-2 text-white",
        color,
        active && "outline-3 outline-highlight",
        className,
      )}
    >
      <button
        type="button"
        aria-pressed={active}
        onClick={() => select(group)}
        className="game-text mb-1.5 flex w-full cursor-pointer items-baseline justify-between gap-2 rounded-sm text-left text-base uppercase outline-none focus-visible:ring-3 focus-visible:ring-white sm:text-lg"
      >
        {label}
        <span className="text-sm">
          {ids.length}/{limit}
        </span>
      </button>
      <div className={cn("grid gap-1.5", columns)}>
        {ids.map((id) => {
          const info = catalog.brawlers.get(id);
          const name = info?.name ?? `Brawler ${id}`;
          return (
            <button
              key={id}
              type="button"
              aria-label={`Remover ${name}`}
              title={`Remover ${name}`}
              onClick={() => remove(group, id)}
              className={slotClass}
            >
              <EntityImage
                name={name}
                imageUrl={info?.imageUrl ?? null}
                className={cn("size-full", group === "bans" && "brightness-75 grayscale")}
              />
              {group === "bans" && (
                <Ban
                  aria-hidden="true"
                  strokeWidth={3}
                  className="absolute inset-0 m-auto size-3/5 text-loss"
                />
              )}
            </button>
          );
        })}
        {emptySlots.map((slot) => (
          <button
            key={slot}
            type="button"
            aria-label={`${label}: escolher brawler ${slot}`}
            onClick={() => select(group)}
            className={cn(
              slotClass,
              "grid place-items-center border-2 border-dashed border-white/50 bg-black/25",
            )}
          >
            <Plus aria-hidden="true" className="size-5 text-white/70" />
          </button>
        ))}
      </div>
    </section>
  );
}
