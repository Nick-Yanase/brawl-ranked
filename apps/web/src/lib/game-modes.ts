type GameMode = { label: string; color: string };

const modes: Record<string, GameMode> = {
  gemgrab: { label: "Pique-Gema", color: "#9b3df0" },
  brawlball: { label: "Fute-Brawl", color: "#5b7fe0" },
  heist: { label: "Roubo", color: "#cf52cf" },
  bounty: { label: "Caça-Estrelas", color: "#00a9d6" },
  hotzone: { label: "Zona Estratégica", color: "#e0314f" },
  knockout: { label: "Nocaute", color: "#ef7a1a" },
};

/** Modos da ranqueada, para filtros */
export const rankedModes = Object.entries(modes).map(([key, { label }]) => ({ key, label }));

/** A BrawlAPI manda "Gem Grab" e a Supercell, "gemGrab": os dois viram "gemgrab" */
const modeKey = (mode: string) => mode.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Chave do modo, ou null se ele não existe na ranqueada */
export function rankedModeKey(mode: string): string | null {
  const key = modeKey(mode);
  return key in modes ? key : null;
}

export function gameMode(mode: string): GameMode {
  return modes[modeKey(mode)] ?? { label: mode, color: "#5e5576" };
}
