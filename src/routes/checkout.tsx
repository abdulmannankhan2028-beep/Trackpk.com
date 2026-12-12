import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { StorefrontFooter } from "@/components/storefront/StorefrontFooter";
import { StorefrontHeader } from "@/components/storefront/StorefrontHeader";
import { STORE_CONFIG } from "@/data/store-config";
import { products } from "@/data/products";
import { formatPrice } from "@/components/storefront/ProductCard";
import { useStorefrontCart } from "@/stores/storefront-cart";
import {
  buildWhatsAppOrderUrl,
  createOrderSummary,
  type DeliveryDetails,
} from "@/lib/whatsapp-order";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: `Delivery details — ${STORE_CONFIG.brandName}` },
      {
        name: "description",
        content: `Prepare a cash on delivery inquiry for ${STORE_CONFIG.brandName} by WhatsApp. No order is placed until availability is confirmed.`,
      },
      { property: "og:title", content: `Delivery details — ${STORE_CONFIG.brandName}` },
      {
        property: "og:description",
        content: `Prepare a cash on delivery inquiry for ${STORE_CONFIG.brandName} by WhatsApp.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

const emptyDetails: DeliveryDetails = { name: "", phone: "", city: "", address: "", notes: "" };

function CheckoutPage() {
  const { items, subtotal } = useStorefrontCart();
  const [details, setDetails] = useState(emptyDetails);
  const [error, setError] = useState("");
  const activeProducts = products.filter((product) =>
    items.some((item) => item.productId === product.id),
  );
  const canSend = Boolean(STORE_CONFIG.whatsappBusinessNumber.replace(/\D/g, ""));

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSend) {
      setError("WhatsApp order contact has not been configured yet. No order was sent.");
      return;
    }
    const summary = createOrderSummary(details, items, products);
    const url = buildWhatsAppOrderUrl(STORE_CONFIG.whatsappBusinessNumber, summary);
    if (!url) {
      setError("WhatsApp order contact has not been configured yet. No order was sent.");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function updateField(field: keyof DeliveryDetails, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
    setError("");
  }

  return (
    <div className="storefront">
      <div className="announcement-bar">
        <span>Cash on delivery inquiry</span>
        <span className="announcement-bar__separator">/</span>
        <span>No payment collected here</span>
      </div>
      <StorefrontHeader />
      <main className="checkout-page section-wrap">
        <Link className="back-link" to="/">
          <ArrowLeft /> Back to the collection
        </Link>
        <div className="checkout-heading">
          <p className="eyebrow">
            <span className="eyebrow__line" />
            Buyer details
          </p>
          <h1>
            Your order <em>details.</em>
          </h1>
          <p>
            Enter your name, phone, city, and delivery address to prepare a cash-on-delivery request
            with {STORE_CONFIG.brandName}. Your order is not placed until details and availability
            are confirmed.
          </p>
        </div>
        {items.length === 0 ? (
          <div className="checkout-empty">
            <p>Your bag is empty.</p>
            <Button asChild>
              <Link to="/">Browse the collection</Link>
            </Button>
          </div>
        ) : (
          <div className="checkout-layout">
            <form className="delivery-form" onSubmit={submitOrder}>
              <h2>Buyer and delivery information</h2>
              <label htmlFor="delivery-name">Full name</label>
              <Input
                id="delivery-name"
                required
                autoComplete="name"
                value={details.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="Your name"
              />
              <label htmlFor="delivery-phone">Phone number</label>
              <Input
                id="delivery-phone"
                type="tel"
                required
                autoComplete="tel"
                value={details.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="03xx xxx xxxx"
              />
              <label htmlFor="delivery-city">City</label>
              <Input
                id="delivery-city"
                required
                autoComplete="address-level2"
                value={details.city}
                onChange={(event) => updateField("city", event.target.value)}
                placeholder="City"
              />
              <label htmlFor="delivery-address">Complete delivery address</label>
              <Textarea
                id="delivery-address"
                required
                autoComplete="street-address"
                value={details.address}
                onChange={(event) => updateField("address", event.target.value)}
                placeholder="House, street, area"
                rows={3}
              />
              <label htmlFor="delivery-notes">
                Additional notes <span>(optional)</span>
              </label>
              <Textarea
                id="delivery-notes"
                value={details.notes}
                onChange={(event) => updateField("notes", event.target.value)}
                placeholder="Anything else we should know?"
                rows={2}
              />
              {error && (
                <p className="checkout-error" role="alert">
                  {error}
                </p>
              )}
              <Button type="submit" size="lg" className="delivery-form__submit" disabled={!canSend}>
                <MessageCircle aria-hidden="true" />
                {canSend ? "Prepare WhatsApp request" : "WhatsApp contact not configured"}
              </Button>
              {!canSend && (
                <p className="delivery-form__configuration">
                  The store owner must add a business WhatsApp number before requests can be sent.
                </p>
              )}
            </form>
            <aside className="order-summary">
              <h2>Your order</h2>
              <div className="order-summary__items">
                {items.map((item) => {
                  const product = products.find((candidate) => candidate.id === item.productId);
                  if (!product) return null;
                  return (
                    <div
                      className="order-summary__line"
                      key={`${item.productId}-${item.size}-${item.color}`}
                    >
                      <div>
                        <strong>{product.name}</strong>
                        <span>
                          {item.color} · Size {item.size} · Qty {item.quantity}
                        </span>
                      </div>
                      <b>{formatPrice(product.pricePkr * item.quantity)}</b>
                    </div>
                  );
                })}
              </div>
              <div className="order-summary__total">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="order-summary__note">
                Illustrative catalog prices only. Delivery cost and actual stock are not included or
                confirmed.
              </p>
              <p className="order-summary__secure">
                <MessageCircle aria-hidden="true" /> Your details are prepared in a WhatsApp
                message. Nothing is stored or submitted here.
              </p>
              <p className="order-summary__count">
                {activeProducts.length} {activeProducts.length === 1 ? "style" : "styles"} · Cash on
                delivery inquiry
              </p>
            </aside>
          </div>
        )}
      </main>
      <StorefrontFooter />
    </div>
  );
}
