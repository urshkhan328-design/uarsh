export const STORAGE_KEYS = {
  CART: "luxecart_cart_v1",
  WISHLIST: "luxecart_wishlist_v1",
  COUPON: "luxecart_coupon_v1",
  CATALOG: "luxecart_catalog_v1",
  ORDERS: "luxecart_orders_v1",
  AUTH_USER: "luxecart_auth_user_v1",
  REGISTERED_USERS: "luxecart_registered_users_v1",
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing errors safely
  }
}

export function removeStorage(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors safely
  }
}
