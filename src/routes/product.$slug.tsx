import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Minus, Plus, X } from "lucide-react";
import { useState } from "react";

import { StorefrontFooter } from "@/components/storefront/StorefrontFooter";
import { StorefrontHeader } from "@/components/storefront/StorefrontHeader";
import { TracksuitIllustration } from "@/components/storefront/TracksuitIllustration";
import { Button } from "@/components/ui/button";
import { findProductBySlug, visibleProducts, type ProductView } from "@/data/products";
import { ProductCard, SizeRadios, formatPrice } from "@/components/storefront/ProductCard";
import {
  CART_STORAGE_KEY,
  createBuyNowCartItem,
  useStorefrontCart,
} from "@/stores/storefront-cart";
import { STORE_CONFIG } from "@/data/store-config";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = findProductBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    const title = product
      ? `${product.name} — ${STORE_CONFIG.brandName}`
      : `Product unavailable — ${STORE_CONFIG.brandName}`;
    const description =
      product?.description ?? `This ${STORE_CONFIG.brandName} product could not be found.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { addItem } = useStorefrontCart();
  const initialSize = product.sizes[0] ?? "M";
  const initialColor = product.colors[0] ?? "Unspecified";
  const [size, setSize] = useState<string>(initialSize);
  const [color, setColor] = useState<string>(initialColor);
  const [quantity, setQuantity] = useState(1);
  const [galleryView, setGalleryView] = useState<ProductView>("main");

  return (
    <div className="storefront">
      <div className="announcement-bar">
        <span>Built for your own pace</span>
        <span className="announcement-bar__separator">/</span>
        <span>Cash on delivery inquiry</span>
      </div>
      <StorefrontHeader />
      <main className="product-page section-wrap">
        <Link className="back-link" to="/">
          <ArrowLeft /> Back to the collection
        </Link>
        <div className="product-detail">
          <div className="product-detail__gallery">
            <div className="product-detail__gallery-layout">
              <div className="product-detail__main-art">
                <TracksuitIllustration product={product} view={galleryView} />
              </div>
              <div className="product-detail__thumbs" aria-label="Product gallery">
                {product.images.map((image) => (
                  <Button
                    key={image.view}
                    type="button"
                    variant="ghost"
                    className={`product-detail__thumb${galleryView === image.view ? " is-active" : ""}`}
                    aria-label={`View ${image.label.toLowerCase()} photo · ${image.filename}`}
                    aria-pressed={galleryView === image.view}
                    onClick={() => setGalleryView(image.view)}
                  >
                    <TracksuitIllustration product={product} view={image.view} detail />
                  </Button>
                ))}
              </div>
            </div>
            <div className="package-boxes">
              <div>
                <h3 className="package-boxes__title">What's included</h3>
                <ul className="package-box package-box--in">
                  {[
                    "Matching zip jacket",
                    "Matching trousers",
                    "Sizes M, L, XL and XXL",
                    "Cash on delivery",
                    "Order confirmed on WhatsApp",
                    "Exchange help after delivery",
                  ].map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="package-boxes__title">Not included</h3>
                <ul className="package-box package-box--out">
                  {[
                    "Shoes and tee shown in photos",
                    "Delivery charges (confirmed on WhatsApp)",
                    "Exchange on worn or washed items",
                    "Anything not listed in inclusions",
                  ].map((item) => (
                    <li key={item}>
                      <X aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="product-detail__info">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              {product.category}
            </p>
            <h1>{product.name}</h1>
            <p className="product-detail__price">
              {product.compareAtPkr > product.pricePkr ? (
                <s className="product-card__compare">{formatPrice(product.compareAtPkr)}</s>
              ) : null}
              {formatPrice(product.pricePkr)}{" "}
              {product.discountPercent > 0 ? (
                <span className="product-card__discount">-{product.discountPercent}%</span>
              ) : null}
            </p>
            <p className="product-detail__description">{product.description}</p>
            <div className="product-detail__availability">
              <span className="status-dot" /> In stock · confirmed on WhatsApp
            </div>
            <div className="size-picker__heading">
              <span className="field-label">Size</span>
              <span>M · L · XL · XXL</span>
            </div>
            <SizeRadios sizes={product.sizes} value={size} onChange={setSize} />
            <label className="field-label" htmlFor="product-color">
              Color
            </label>
            <div className="color-swatches" role="group" aria-label="Choose color">
              {product.colors.map((value) => (
                <Button
                  key={value}
                  type="button"
                  variant="ghost"
                  className={`color-swatch${color === value ? " is-active" : ""}`}
                  data-color={value.toLowerCase()}
                  aria-label={`Choose ${value}`}
                  aria-pressed={color === value}
                  title={value}
                  onClick={() => setColor(value)}
                />
              ))}
            </div>
            <label className="field-label">Quantity</label>
            <div className="quantity-control">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              >
                <Minus />
              </Button>
              <span aria-live="polite">{quantity}</span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Increase quantity"
                onClick={() => setQuantity((value) => value + 1)}
              >
                <Plus />
              </Button>
            </div>
            <Button
              className="product-detail__add pill-cart-button"
              size="lg"
              onClick={() => addItem({ productId: product.id, size, color, quantity })}
            >
              Add to bag · {formatPrice(product.pricePkr * quantity)}
            </Button>
            <Button
              type="button"
              className="product-detail__buy-now"
              size="lg"
              variant="outline"
              onClick={() => {
                window.localStorage.setItem(
                  CART_STORAGE_KEY,
                  JSON.stringify(
                    createBuyNowCartItem({ productId: product.id, size, color, quantity }),
                  ),
                );
                window.location.assign("/checkout");
              }}
            >
              Buy it now
            </Button>
            <p className="product-detail__buyer-note">
              Go straight to your buyer and delivery details.
            </p>
            <p className="product-detail__fineprint">
              Availability and delivery are confirmed with you on WhatsApp before your order is
              dispatched.
            </p>
            <div className="product-info-tabs">
              <details className="faq-item" open>
                <summary>Description</summary>
                <p>{product.description} Comes as a matching jacket and trousers.</p>
              </details>
              <details className="faq-item">
                <summary>How to wear</summary>
                <p>
                  Wear the jacket zipped for warmth or open over a tee. Pair the trousers with
                  trainers for training or a relaxed everyday look. Choose your usual size; pick one
                  size up for a looser fit.
                </p>
              </details>
              <details className="faq-item">
                <summary>Care instructions</summary>
                <p>
                  Machine wash cold, inside out, with similar colors. Do not bleach. Tumble dry low
                  or line dry in shade. Do not iron directly on prints or logos.
                </p>
              </details>
              <details className="faq-item">
                <summary>Safety</summary>
                <p>
                  Keep away from fire and high heat. Tuck in or tie loose drawstrings during
                  exercise and around machinery. Not designed as protective sportswear. Keep small
                  parts such as zip pulls away from young children.
                </p>
              </details>
              <details className="faq-item">
                <summary>Delivery &amp; exchange</summary>
                <p>
                  Cash on delivery. Delivery time and exchange options are confirmed with you on
                  WhatsApp ({STORE_CONFIG.whatsappBusinessNumber}) before your order is accepted.
                </p>
              </details>
            </div>
            <div className="product-detail__extra">
              <span>Category</span>
              <span>{product.category}</span>
            </div>
            <div className="product-detail__extra">
              <span>Style</span>
              <span>{product.colors.join(" / ")}</span>
            </div>
          </div>
        </div>
        <section className="related-products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__line" />
                More to move in
              </p>
              <h2>
                Keep it <em>going.</em>
              </h2>
            </div>
          </div>
          <div className="product-grid">
            {visibleProducts
              .filter((item) => item.id !== product.id)
              .slice(0, 3)
              .map((item) => (
                <ProductCard product={item} key={item.id} />
              ))}
          </div>
        </section>
      </main>
      <StorefrontFooter />
    </div>
  );
}
