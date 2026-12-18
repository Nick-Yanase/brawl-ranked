import { type WinStat, winRate } from "@brawl/shared";

const integer = new Intl.NumberFormat("pt-BR");
const dateTime = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" });

export const formatNumber = (value: number) => integer.format(value);
export const formatDateTime = (iso: string) => dateTime.format(new Date(iso));
export const formatWinRate = (stat: WinStat) => `${Math.round(winRate(stat) * 100)}%`;
export const formatGames = (games: number) => `${games} ${games === 1 ? "partida" : "partidas"}`;
