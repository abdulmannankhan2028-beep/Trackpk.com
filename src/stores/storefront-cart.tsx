import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products as productsForPrices } from "@/data/products";

export type CartItem = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
};

export const CART_STORAGE_KEY = "stride-cart";

export function createBuyNowCartItem(item: CartItem): CartItem[] {
  return [{ ...item }];
}

export function getCartItemCount(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartSubtotal(items: CartItem[], prices: Record<string, number>) {
  return items.reduce((sum, item) => sum + (prices[item.productId] ?? 0) * item.quantity, 0);
}

function readCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    const value: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(value)) return [];
    return value.filter(
      (item): item is CartItem =>
        typeof item?.productId === "string" &&
        typeof item?.size === "string" &&
        typeof item?.color === "string" &&
        Number.isInteger(item?.quantity) &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

type CartContextValue = {
  items: CartItem[];
  isHydrated: boolean;
  isOpen: boolean;
  itemCount: number;
  subtotal: number;
  setIsOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function StorefrontCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setItems(readCart());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [isHydrated, items]);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      const quantity = item.quantity ?? 1;
      const currentItems = isHydrated ? items : readCart();
      const existing = currentItems.find(
        (line) =>
          line.productId === item.productId && line.size === item.size && line.color === item.color,
      );
      const nextItems = existing
        ? currentItems.map((line) =>
            line === existing ? { ...line, quantity: line.quantity + quantity } : line,
          )
        : [...currentItems, { ...item, quantity }];
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
      setItems(nextItems);
      setIsOpen(true);
    },
    [isHydrated, items],
  );

  const updateQuantity = useCallback(
    (productId: string, size: string, color: string, quantity: number) => {
      setItems((current) =>
        quantity < 1
          ? current.filter(
              (item) =>
                !(item.productId === productId && item.size === size && item.color === color),
            )
          : current.map((item) =>
              item.productId === productId && item.size === size && item.color === color
                ? { ...item, quantity }
                : item,
            ),
      );
    },
    [],
  );

  const removeItem = useCallback((productId: string, size: string, color: string) => {
    setItems((current) =>
      current.filter(
        (item) => !(item.productId === productId && item.size === size && item.color === color),
      ),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const value = useMemo(
    () => ({
      items,
      isHydrated,
      isOpen,
      itemCount: getCartItemCount(items),
      subtotal: getCartSubtotal(
        items,
        Object.fromEntries(productsForPrices.map((product) => [product.id, product.pricePkr])),
      ),
      setIsOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, isHydrated, isOpen, addItem, updateQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useStorefrontCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("Storefront cart must be used inside StorefrontCartProvider.");
  return context;
}
