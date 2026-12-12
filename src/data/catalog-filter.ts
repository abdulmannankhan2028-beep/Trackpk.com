import type { StoreProduct } from "@/data/products";

export type CatalogSort = "featured" | "price-asc" | "price-desc" | "discount" | "name";

export const SORT_OPTIONS: { value: CatalogSort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "discount", label: "Biggest discount" },
  { value: "name", label: "Alphabetically, A–Z" },
];

export function filterAndSortProducts(
  list: StoreProduct[],
  {
    query = "",
    sort = "featured",
    onlyIds,
    category = "all",
  }: { query?: string; sort?: CatalogSort; onlyIds?: string[] | null; category?: string },
) {
  const q = query.trim().toLowerCase();
  const filtered = list.filter((product) => {
    if (onlyIds && !onlyIds.includes(product.id)) return false;
    if (category !== "all" && product.category !== category) return false;
    if (!q) return true;
    return [product.name, product.category, ...product.colors].some((text) =>
      text.toLowerCase().includes(q),
    );
  });
  const sorted = [...filtered];
  if (sort === "price-asc") sorted.sort((a, b) => a.pricePkr - b.pricePkr);
  if (sort === "price-desc") sorted.sort((a, b) => b.pricePkr - a.pricePkr);
  if (sort === "discount") sorted.sort((a, b) => b.discountPercent - a.discountPercent);
  if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
  return sorted;
}
