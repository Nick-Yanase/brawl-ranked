import { describe, expect, it } from "vitest";
import { groupByTag } from "./profiles";

describe("groupByTag", () => {
  it("junta as contas com a mesma tag", () => {
    const rows = [
      { id: "a", playerTag: "#2PP" },
      { id: "b", playerTag: "#2PP" },
      { id: "c", playerTag: "#9QQ" },
    ];
    expect(groupByTag(rows)).toEqual([
      { playerTag: "#2PP", userIds: ["a", "b"] },
      { playerTag: "#9QQ", userIds: ["c"] },
    ]);
  });
});
