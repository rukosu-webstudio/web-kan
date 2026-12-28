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
  it("should apply the percentage to the price", () => {
    expect(getDiscount(200, 20)).toEqual({ finalPrice: 160, percent: 20 });
    expect(getDiscount(195, 15)).toEqual({ finalPrice: 165.75, percent: 15 });
  });

  it("should return null when there is no valid discount", () => {
    for (const value of [undefined, null, "", 0, -10, 100, "abc"]) {
      expect(getDiscount(200, value)).toBeNull();
    }
  });
});
