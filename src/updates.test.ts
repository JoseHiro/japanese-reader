import { describe, expect, it } from "vitest";
import { LATEST_UPDATE, UPDATES, formatUpdateDate } from "./updates";

describe("UPDATES", () => {
  it("is newest first with valid dates and at least one item each", () => {
    for (const [i, u] of UPDATES.entries()) {
      expect(u.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(u.items.length, u.date).toBeGreaterThan(0);
      if (i > 0) expect(u.date < UPDATES[i - 1].date, u.date).toBe(true);
    }
    expect(LATEST_UPDATE).toBe(UPDATES[0].date);
  });

  it("formats dates in English", () => {
    expect(formatUpdateDate("2026-11-28")).toBe("Nov 28, 2026");
  });
});
