import type { IProductCard } from "@/types/pages-cms";

/**
 * Equivalent category names written from the CMS, mapped to a canonical value.
 * Lets editors type "Hombre" or "Men" without breaking the section filters.
 */
const CATEGORY_ALIASES: Record<string, string> = {
  hombre: "men",
  hombres: "men",
  men: "men",
  mujer: "women",
  mujeres: "women",
  women: "women",
};

/**
 * Reduces a category to its canonical form (trimmed, lowercase, de-aliased).
 */
export const normalizeCategory = (value: string): string => {
  const normalized = value.trim().toLowerCase();
  return CATEGORY_ALIASES[normalized] ?? normalized;
};

/**
 * Checks whether a product's categories include the target one,
 * ignoring case, surrounding spaces and language variants.
 */
export const matchesCategory = (
  categories: string[] | undefined,
  target: string
): boolean => {
  const normalizedTarget = normalizeCategory(target);
  return (
    categories?.some((c) => normalizeCategory(c) === normalizedTarget) ?? false
  );
};

/**
 * Normalizes a string by trimming and converting to lowercase,
 * then capitalizes the first letter for consistent display.
 */
export const formatFilterLabel = (label: string): string => {
  const normalized = label.trim().toLowerCase();
  if (!normalized) {
    return "";
  }
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
};

/**
 * Extracts unique, formatted values from a collection of strings or arrays of strings.
 */
export const getUniqueFilters = (
  values: (string | string[] | undefined)[],
  normalize: (value: string) => string = (v) => v.trim().toLowerCase()
): string[] => {
  const uniqueSet = new Set<string>();

  for (const value of values) {
    if (!value) {
      continue;
    }

    if (Array.isArray(value)) {
      for (const v of value) {
        uniqueSet.add(normalize(v));
      }
    } else {
      // Split by comma in case the string contains multiple values
      for (const v of value.split(",")) {
        uniqueSet.add(normalize(v));
      }
    }
  }

  uniqueSet.delete("");

  const sortedValues = Array.from(uniqueSet).sort().map(formatFilterLabel);

  return ["Todo", ...sortedValues];
};

export interface FilterGroup {
  items: string[];
  title: string;
}

/**
 * Generates all filter groups for the product list.
 */
export const getProductFilterGroups = (
  products: IProductCard[]
): FilterGroup[] => {
  const activeProducts = products.filter((p) => p.active !== false);

  return [
    {
      title: "Categorias",
      items: getUniqueFilters(
        activeProducts.map((p) => p.category),
        normalizeCategory
      ),
    },
    {
      title: "Etiquetas",
      items: getUniqueFilters(activeProducts.map((p) => p.tag)),
    },
    {
      title: "Tallas",
      items: getUniqueFilters(activeProducts.map((p) => p.size)),
    },
    {
      title: "Colores",
      items: getUniqueFilters(activeProducts.map((p) => p.color)),
    },
  ].filter((group) => group.items.length > 1); // Only show filters that have more than just "Todo"
};
