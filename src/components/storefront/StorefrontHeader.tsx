import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Minus, Plus, Search, ShoppingBag, Trash2, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { TracksuitIllustration } from "@/components/storefront/TracksuitIllustration";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { formatPrice } from "@/components/storefront/ProductCard";
import { products } from "@/data/products";
import { STORE_CONFIG } from "@/data/store-config";
import { useStorefrontCart } from "@/stores/storefront-cart";
import { useWishlist } from "@/stores/wishlist";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Sale", to: "/sale" },
  { label: "Blog", to: "/blog" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
] as const;

const policyLinks = [
  { label: "Exchange", slug: "exchange-policy" },
  { label: "Return", slug: "return-policy" },
] as const;

export function StorefrontHeader() {
  const { items, itemCount, subtotal, isOpen, setIsOpen, updateQuantity, removeItem } =
    useStorefrontCart();
  const wishlist = useWishlist();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");

  return (
    <header className="store-header">
      <div className="store-header__inner">
        <Link to="/" className="store-wordmark" aria-label={`${STORE_CONFIG.brandName} home`}>
          <span>{STORE_CONFIG.brandName}</span>
        </Link>
        <nav className="store-header__nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "is-active" }}
            >
              {item.label}
            </Link>
          ))}
          {policyLinks.map((item) => (
            <Link
              key={item.slug}
              to="/policies/$slug"
              params={{ slug: item.slug }}
              activeProps={{ className: "is-active" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="store-header__actions">
          {searchOpen ? (
            <form
              className="store-header__search"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                const q = term.trim();
                setSearchOpen(false);
                void navigate({ to: "/shop", search: { q: q || undefined } });
              }}
            >
              <input
                autoFocus
                type="search"
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Search products"
                aria-label="Search products"
              />
            </form>
          ) : null}
          <Button
            variant="ghost"
            size="icon"
            className="store-header__icon"
            aria-label={searchOpen ? "Close search" : "Search products"}
            onClick={() => setSearchOpen((value) => !value)}
          >
            {searchOpen ? <X aria-hidden="true" /> : <Search aria-hidden="true" />}
          </Button>
          <Link
            to="/shop"
            search={{ wishlist: true }}
            className="store-header__icon"
            aria-label={`Wishlist, ${wishlist.ids.length} items`}
          >
            <Heart aria-hidden="true" />
            <span className="store-header__bag-count">{wishlist.ids.length}</span>
          </Link>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Open bag, ${itemCount} items`}
                className="store-header__bag"
              >
                <ShoppingBag aria-hidden="true" />
                <span className="store-header__bag-count">{itemCount}</span>
              </Button>
            </SheetTrigger>
            <SheetContent className="cart-sheet">
              <SheetHeader>
                <SheetTitle>
                  Your bag <span className="cart-sheet__count">({itemCount})</span>
                </SheetTitle>
                <SheetDescription>Cash on delivery · order by WhatsApp</SheetDescription>
              </SheetHeader>
              {items.length === 0 ? (
                <div className="cart-sheet__empty">
                  <ShoppingBag aria-hidden="true" />
                  <p>Your bag is taking a breather.</p>
                  <Button variant="outline" onClick={() => setIsOpen(false)}>
                    Explore the collection
                  </Button>
                </div>
              ) : (
                <>
                  <div className="cart-sheet__items">
                    {items.map((item) => {
                      const product = products.find((candidate) => candidate.id === item.productId);
                      if (!product) return null;
                      return (
                        <div
                          className="cart-line"
                          key={`${item.productId}-${item.size}-${item.color}`}
                        >
                          <TracksuitIllustration product={product} className="cart-line__art" />
                          <div className="cart-line__body">
                            <p className="cart-line__name">{product.name}</p>
                            <p className="cart-line__option">
                              {item.color} · Size {item.size}
                            </p>
                            <p className="cart-line__price">
                              {formatPrice(product.pricePkr * item.quantity)}
                            </p>
                            <div className="cart-line__controls">
                              <Button
                                variant="outline"
                                size="icon"
                                aria-label={`Decrease ${product.name}`}
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.size,
                                    item.color,
                                    item.quantity - 1,
                                  )
                                }
                              >
                                <Minus />
                              </Button>
                              <span>{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                aria-label={`Increase ${product.name}`}
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.size,
                                    item.color,
                                    item.quantity + 1,
                                  )
                                }
                              >
                                <Plus />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label={`Remove ${product.name}`}
                                onClick={() => removeItem(item.productId, item.size, item.color)}
                              >
                                <Trash2 />
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="cart-sheet__footer">
                    <div className="cart-sheet__subtotal">
                      <span>Subtotal</span>
                      <strong>{formatPrice(subtotal)}</strong>
                    </div>
                    <p className="cart-sheet__disclaimer">
                      Totals shown in PKR; delivery is confirmed directly on WhatsApp.
                    </p>
                    <Button asChild className="w-full">
                      <Link to="/checkout">Continue to delivery details</Link>
                    </Button>
                  </div>
                </>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
