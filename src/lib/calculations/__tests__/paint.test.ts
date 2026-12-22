import { describe, it, expect } from "vitest";
import { calcPaint } from "../paint";

describe("Paint", () => {
  it("basic paint calculation", () => {
    const r = calcPaint({
      walls: 4, length: 5, height: 3, openings: 4, coats: 2,
      coverage: 10, packageSize: 10, price: 350000,
    });
    expect(r.gross).toBe(60);
    expect(r.net).toBe(56);
    expect(r.total).toBe(112);
    expect(r.liters).toBeCloseTo(11.2, 2);
    expect(r.packages).toBe(2);
    expect(r.cost).toBe(700000);
  });
});
