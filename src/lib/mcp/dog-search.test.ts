import { describe, expect, it } from "vitest";
import { escapeLikePattern, mergeDogSearchResults } from "./dog-search";

describe("dog search safety", () => {
  it("treats LIKE wildcard characters as literal search text", () => {
    expect(escapeLikePattern("100%_\\match")).toBe("100\\%\\_\\\\match");
  });

  it("leaves ordinary Spanish names and breeds unchanged", () => {
    expect(escapeLikePattern("Pastor Alemán")).toBe("Pastor Alemán");
  });

  it("deduplicates name and breed matches and keeps the newest results", () => {
    const older = { id: "b", created_at: "2026-01-01T00:00:00Z" };
    const newer = { id: "a", created_at: "2026-02-01T00:00:00Z" };

    expect(mergeDogSearchResults([older, newer], [newer], 1)).toEqual([newer]);
  });
});
