import { Link } from "@tanstack/react-router";
import { Eye, Heart, ShoppingBasket } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ProductView, StoreProduct } from "@/data/products";
import { STORE_CONFIG } from "@/data/store-config";
import { useStorefrontCart } from "@/stores/storefront-cart";
import { useWishlist } from "@/stores/wishlist";

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: STORE_CONFIG.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function imageFor(product: StoreProduct, view: ProductView) {
  const image = product.images.find((item) => item.view === view);
  // Shop-card hover photos skip empty placeholder slots.
  return image?.src && !image.placeholder ? image.src : product.photo;
}

export function SizeRadios({
  sizes,
  value,
  onChange,
}: {
  sizes: string[];
  value: string;
  onChange: (size: string) => void;
}) {
  return (
    <div className="size-radios" role="radiogroup" aria-label="Choose size">
      {sizes.map((size) => (
        <button
          key={size}
          type="button"
          role="radio"
          aria-checked={value === size}
          className={`size-radio${value === size ? " is-active" : ""}`}
          onClick={() => onChange(size)}
        >
          <span className="size-radio__dot" aria-hidden="true" />
          {size}
        </button>
      ))}
    </div>
  );
}

export function ProductCard({ product }: { product: StoreProduct }) {
  const { addItem } = useStorefrontCart();
  const wishlist = useWishlist();
  const [quickOpen, setQuickOpen] = useState(false);
  const defaultSize = product.sizes[0] ?? "M";
  const [quickSize, setQuickSize] = useState(defaultSize);
  const defaultColor = product.colors[0] ?? "Unspecified";
  const soldOut = product.availability === "sold-out";
  const front = imageFor(product, "main");
  const worn = imageFor(product, "photo2");
  const fabric = imageFor(product, "photo3");
  const saved = wishlist.has(product.id);

  return (
    <article className="product-card">
      <div className="product-card__media-wrap">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="product-card__image-link"
          aria-label={product.name}
        >
          <div className={`card-media track-art--${product.artStyle}`}>
            <img
              className="card-media__img"
              src={front}
              alt={product.name}
              width={768}
              height={1152}
              loading="lazy"
              decoding="async"
            />
            {worn !== front ? (
              <img
                className="card-media__img card-media__img--worn"
                src={worn}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
            ) : null}
            {fabric !== front ? (
              <img
                className="card-media__img card-media__img--fabric"
                src={fabric}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
            ) : null}
          </div>
        </Link>
        <div className="product-card__top-left">
          <button
            type="button"
            className={`card-icon-button${saved ? " is-saved" : ""}`}
            aria-label={
              saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`
            }
            aria-pressed={saved}
            onClick={() => wishlist.toggle(product.id)}
          >
            <Heart aria-hidden="true" />
          </button>
          {product.discountPercent > 0 ? (
            <span className="product-card__discount">-{product.discountPercent}%</span>
          ) : null}
        </div>
        <div className="product-card__actions">
          <button
            type="button"
            className="card-icon-button"
            aria-label={`Quick view ${product.name}`}
            onClick={() => setQuickOpen(true)}
          >
            <Eye aria-hidden="true" />
          </button>
          <button
            type="button"
            className="card-icon-button"
            aria-label={`Add ${product.name} to bag`}
            disabled={soldOut}
            onClick={() =>
              addItem({ productId: product.id, size: defaultSize, color: defaultColor })
            }
          >
            <ShoppingBasket aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="product-card__content">
        <div>
          <p className="product-card__category">{product.category}</p>
          <div className="product-card__title-row">
            <Link
              to="/product/$slug"
              params={{ slug: product.slug }}
              className="product-card__title"
            >
              {product.name}
            </Link>
            <span
              className="product-card__colors"
              aria-label={`Colors: ${product.colors.join(", ")}`}
            >
              {product.colors.map((value) => (
                <span
                  key={value}
                  className="product-card__color"
                  data-color={value.toLowerCase()}
                  title={value}
                />
              ))}
            </span>
          </div>
        </div>
        <span className="product-card__price">
          {product.compareAtPkr > product.pricePkr ? (
            <s className="product-card__compare">{formatPrice(product.compareAtPkr)}</s>
          ) : null}
          {formatPrice(product.pricePkr)}
        </span>
        <button type="button" className="product-card__choose" onClick={() => setQuickOpen(true)}>
          Choose options
        </button>
      </div>
      <Dialog open={quickOpen} onOpenChange={setQuickOpen}>
        <DialogContent className="quick-view">
          <img className="quick-view__img" src={front} alt={product.name} />
          <div className="quick-view__info">
            <p className="product-card__category">{product.category}</p>
            <DialogTitle className="quick-view__title">{product.name}</DialogTitle>
            <p className="quick-view__price">
              {product.compareAtPkr > product.pricePkr ? (
                <s className="product-card__compare">{formatPrice(product.compareAtPkr)}</s>
              ) : null}
              {formatPrice(product.pricePkr)}
              {product.discountPercent > 0 ? (
                <span className="product-card__discount">-{product.discountPercent}%</span>
              ) : null}
            </p>
            <DialogDescription>{product.description}</DialogDescription>
            <span className="field-label">Size</span>
            <SizeRadios sizes={product.sizes} value={quickSize} onChange={setQuickSize} />
            <Button
              className="pill-cart-button"
              disabled={soldOut}
              onClick={() => {
                addItem({ productId: product.id, size: quickSize, color: defaultColor });
                setQuickOpen(false);
              }}
            >
              {soldOut ? "Sold out" : "Add to cart"}
            </Button>
            <Link className="quick-view__link" to="/product/$slug" params={{ slug: product.slug }}>
              View full details
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </article>
  );
}
