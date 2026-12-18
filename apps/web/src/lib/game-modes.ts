type GameMode = { label: string; color: string };

const modes: Record<string, GameMode> = {
  gemgrab: { label: "Pique-Gema", color: "#9b3df0" },
  brawlball: { label: "Fute-Brawl", color: "#5b7fe0" },
  heist: { label: "Roubo", color: "#cf52cf" },
  bounty: { label: "Caça-Estrelas", color: "#00a9d6" },
  hotzone: { label: "Zona Estratégica", color: "#e0314f" },
  knockout: { label: "Nocaute", color: "#ef7a1a" },
};

/** A BrawlAPI manda "Gem Grab" e a Supercell, "gemGrab": os dois viram "gemgrab" */
export function gameMode(mode: string): GameMode {
  const key = mode.toLowerCase().replace(/[^a-z0-9]/g, "");
  return modes[key] ?? { label: mode, color: "#5e5576" };
}
