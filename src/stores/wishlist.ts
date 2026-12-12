import { useCallback, useSyncExternalStore } from "react";

export const WISHLIST_STORAGE_KEY = "stride-wishlist";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(WISHLIST_STORAGE_KEY) ?? "[]");
    cache = Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function toggleWishlistId(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

export function useWishlist() {
  const ids = useSyncExternalStore(subscribe, read, () => EMPTY);
  const toggle = useCallback((id: string) => {
    cache = toggleWishlistId(read(), id);
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(cache));
    listeners.forEach((listener) => listener());
  }, []);
  return { ids, toggle, has: (id: string) => ids.includes(id) };
}
