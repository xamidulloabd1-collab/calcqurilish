import { describe, it, expect } from "vitest";
import { calcBricks } from "../masonry";

describe("Masonry", () => {
  it("gross/net area", () => {
    const r = calcBricks({
      wallLength: 10, wallHeight: 3, wallThickness: 0.25, openingsArea: 4,
      brickL: 0.25, brickW: 0.12, brickH: 0.065, joint: 0.01, walls: 4, waste: 5,
    });
    expect(r.gross).toBe(120);
    expect(r.net).toBe(116);
    expect(r.masonryVol).toBe(29);
    expect(r.count).toBeGreaterThan(0);
  });
});
