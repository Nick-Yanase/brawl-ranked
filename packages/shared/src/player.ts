import { z } from "zod";

export const playerSchema = z.object({
  // Obrigatórios: sem eles o app não funciona
  tag: z.string(),
  name: z.string(),
  trophies: z.number(),
  // Opcionais: o dashboard mostra "—" quando faltam
  highestTrophies: z.number().optional(),
  expLevel: z.number().optional(),
  "3vs3Victories": z.number().optional(),
  soloVictories: z.number().optional(),
  duoVictories: z.number().optional(),
  club: z.object({ name: z.string().optional() }).optional(),
  brawlers: z
    .array(
      z.object({
        id: z.number(),
        name: z.string(),
        power: z.number().optional(),
        rank: z.number().optional(),
        trophies: z.number().optional(),
        highestTrophies: z.number().optional(),
      }),
    )
    .optional(),
});

export type PlayerResponse = z.infer<typeof playerSchema>;
