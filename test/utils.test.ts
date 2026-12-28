import { describe, expect, it } from "vitest";
import { formatPrice, getDiscount } from "../src/lib/utils";

describe("formatPrice", () => {
  it("should format price correctly", () => {
    expect(formatPrice(250)).toBe("250.00 GTQ");
  });

  it("should format string price correctly", () => {
    expect(formatPrice("250")).toBe("250.00 GTQ");
  });

  it("should format large prices with thousands separators", () => {
    // es-GT uses comma as thousands separator
    expect(formatPrice(1250.5)).toBe("1,250.50 GTQ");
  });

  it("should return 0.00 GTQ for invalid prices", () => {
    expect(formatPrice("abc")).toBe("0.00 GTQ");
  });
});

describe("getDiscount", () => {
  it("should calculate the percentage from the discount amount", () => {
    expect(getDiscount(200, 40)).toEqual({ finalPrice: 160, percent: 20 });
    expect(getDiscount(175, 16)).toEqual({ finalPrice: 159, percent: 9 });
  });

  it("should never show 0% or 100%", () => {
    expect(getDiscount(200, 0.1)?.percent).toBe(1);
    expect(getDiscount(200, 199.9)?.percent).toBe(99);
  });

  it("should return null when there is no valid discount amount", () => {
    for (const value of [undefined, null, "", 0, -10, 200, 250, "abc"]) {
      expect(getDiscount(200, value)).toBeNull();
    }
  });
});
