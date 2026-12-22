import { describe, it, expect } from "vitest";
import { rectArea, circleArea, rectVolume, cylinderVolume, trapezoidArea } from "../geometry";

describe("Geometry", () => {
  it("rectArea 10×5 = 50", () => expect(rectArea(10, 5).value).toBe(50));
  it("circleArea r=5 ≈ 78.5398", () => expect(circleArea(5).value).toBeCloseTo(78.5398, 3));
  it("rectVolume 2×3×4 = 24", () => expect(rectVolume(2, 3, 4).value).toBe(24));
  it("cylinderVolume r=1 h=2 ≈ 6.2832", () => expect(cylinderVolume(1, 2).value).toBeCloseTo(6.2832, 3));
  it("trapezoidArea (4,6,5) = 25", () => expect(trapezoidArea(4, 6, 5).value).toBe(25));
  it("negative throws", () => expect(() => rectArea(-1, 5)).toThrow());
  it("zero throws", () => expect(() => rectVolume(0, 1, 1)).toThrow());
});
