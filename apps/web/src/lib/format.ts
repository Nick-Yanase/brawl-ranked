import { type WinStat, winRate } from "@brawl/shared";

const integer = new Intl.NumberFormat("pt-BR");
const dateTime = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" });

export const formatNumber = (value: number) => integer.format(value);
export const formatDateTime = (iso: string) => dateTime.format(new Date(iso));
export const formatWinRate = (stat: WinStat) => `${Math.round(winRate(stat) * 100)}%`;
/** 0.07 → "+7%", -0.03 → "-3%" */
export const formatSignedPercent = (value: number) =>
  `${value > 0 ? "+" : ""}${Math.round(value * 100)}%`;
/** "16000000-16000012-16000045" → [16000000, 16000012, 16000045] */
export const trioIds = (trioKey: string) => trioKey.split("-").map(Number);
export const formatGames = (games: number) => `${games} ${games === 1 ? "partida" : "partidas"}`;
