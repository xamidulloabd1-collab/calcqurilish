import { describe, it, expect } from "vitest";
import { concreteRect, concreteCylinder } from "../concrete";

describe("Concrete", () => {
  it("rect 10×0.4×0.5 = 2 m³", () => {
    const r = concreteRect(10, 0.4, 0.5, 1, 0);
    expect(r.value).toBeCloseTo(2, 3);
  });
  it("rect with qty 4 and 5% waste", () => {
    const r = concreteRect(10, 0.4, 0.5, 4, 5);
    expect(r.value).toBeCloseTo(8, 3);
    expect(r.purchase).toBeCloseTo(8.4, 2);
  });
  it("cylinder r=0.5 h=2", () => {
    const r = concreteCylinder(0.5, 2, 1, 0);
    expect(r.value).toBeCloseTo(Math.PI * 0.25 * 2, 3);
  });
});
