import { describe, expect, it } from "vitest";

import { NOVIDADES, formatNovidadeDate } from "@/data/novidades";

describe("Novidades", () => {
  it("lists updates from newest to oldest with valid dates", () => {
    const dates = NOVIDADES.map((n) => n.date);

    expect(dates.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))).toBe(true);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("formats dates as DD/MM/AAAA", () => {
    expect(formatNovidadeDate("2026-10-11")).toBe("11/10/2026");
  });
});
