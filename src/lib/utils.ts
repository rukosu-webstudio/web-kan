import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function cls11(...inputs: ClassValue[]) {
  return cn(...inputs);
}

export function joinPath(...paths: string[]) {
  return paths.join("/").replace(/\/+/g, "/");
}

export function getCurrentPath(url: URL, level = 0) {
  const paths = url.pathname.split("/").filter(Boolean);
  return paths[level];
}

/**
 * Subtracts a discount amount from the price and calculates its percentage.
 * Returns null when there is no valid discount (empty, 0 or not below price).
 */
export function getDiscount(
  price: number | string,
  discountAmount?: number | string | null
): { finalPrice: number; percent: number } | null {
  const numericPrice = Number(price);
  const amount = Number(discountAmount);

  if (!(amount > 0 && amount < numericPrice)) {
    return null;
  }

  // Keep the label meaningful: never "0% OFF" nor "100% OFF"
  const percent = Math.round((amount / numericPrice) * 100);

  return {
    finalPrice: Math.round((numericPrice - amount) * 100) / 100,
    percent: Math.min(99, Math.max(1, percent)),
  };
}

export function formatPrice(price: number | string): string {
  const numericPrice =
    typeof price === "string" ? Number.parseFloat(price) : price;

  if (Number.isNaN(numericPrice)) {
    return "0.00 GTQ";
  }

  const formattedPrice = new Intl.NumberFormat("es-GT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numericPrice);

  return `${formattedPrice} GTQ`;
}
