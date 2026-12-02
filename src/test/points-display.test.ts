import { describe, expect, it } from "vitest";
import { pointsCreditValue, pointsEarned } from "@/lib/selectors";

describe("points shown to members", () => {
  it("100 points are worth OMR 1.000, so 420 points show as OMR 4.200", () => {
    expect(pointsCreditValue(420, 100)).toBe(4.2);
  });
  it("earn on a product uses the price × quantity at the earn rate", () => {
    expect(pointsEarned(12.5 * 2, 1)).toBe(25);
  });
});
