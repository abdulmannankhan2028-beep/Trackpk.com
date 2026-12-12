import type { CartItem } from "@/stores/storefront-cart";
import type { StoreProduct } from "@/data/products";
import { STORE_CONFIG } from "@/data/store-config";

export type DeliveryDetails = {
  name: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
};

export function createOrderSummary(
  details: DeliveryDetails,
  items: CartItem[],
  catalog: StoreProduct[],
) {
  const byId = new Map(catalog.map((product) => [product.id, product]));
  const lines = items.flatMap((item) => {
    const product = byId.get(item.productId);
    return product
      ? [`${product.name} · Size ${item.size} · ${item.color} · Qty ${item.quantity}`]
      : [];
  });
  const subtotal = items.reduce((sum, item) => {
    const product = byId.get(item.productId);
    return sum + (product?.pricePkr ?? 0) * item.quantity;
  }, 0);
  const money = new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: STORE_CONFIG.currency,
    maximumFractionDigits: 0,
  }).format(subtotal);

  return [
    `Cash on delivery order — ${STORE_CONFIG.brandName}`,
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `City: ${details.city}`,
    `Delivery address: ${details.address}`,
    "Items:",
    ...lines.map((line) => `• ${line}`),
    `Order subtotal: ${money}`,
    `Additional notes: ${details.notes || "None"}`,
    "Please confirm current availability and final delivery details.",
  ].join("\n");
}

export function buildWhatsAppOrderUrl(phone: string, summary: string) {
  const digits = phone.replace(/\D/g, "").replace(/^0/, "92");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(summary)}`;
}
