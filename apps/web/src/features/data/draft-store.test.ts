import { beforeEach, describe, expect, it } from "vitest";
import { useDraftStore } from "./draft-store";

const draft = () => useDraftStore.getState();

describe("useDraftStore", () => {
  beforeEach(() => draft().reset());

  it("não repete brawler entre banidos e times", () => {
    draft().pick("bans", 1);
    draft().pick("enemies", 1);
    draft().pick("allies", 1);
    expect(draft()).toMatchObject({ bans: [1], enemies: [], allies: [] });
  });

  it("não passa de 3 por time", () => {
    for (const id of [1, 2, 3, 4]) draft().pick("allies", id);
    expect(draft().allies).toEqual([1, 2, 3]);
  });

  it("passa para o próximo grupo com vaga quando o atual enche", () => {
    for (const id of [1, 2, 3, 4, 5, 6]) draft().pick("bans", id);
    expect(draft().active).toBe("enemies");
    for (const id of [7, 8, 9]) draft().pick("enemies", id);
    expect(draft().active).toBe("allies");
  });

  it("escolher uma sugestão não tira a vez do grupo que ainda tem vaga", () => {
    draft().select("enemies");
    draft().pick("allies", 1);
    expect(draft().active).toBe("enemies");
  });

  it("remover libera o brawler e volta para o grupo dele", () => {
    draft().pick("bans", 1);
    draft().select("allies");
    draft().remove("bans", 1);
    expect(draft()).toMatchObject({ bans: [], active: "bans" });
  });
});
