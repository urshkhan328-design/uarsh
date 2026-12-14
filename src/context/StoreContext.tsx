"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEMO_COUPONS } from "@/data/coupons";
import { INITIAL_ORDERS } from "@/data/orders";
import { INITIAL_PRODUCTS } from "@/data/products";
import { DEMO_ACCOUNTS } from "@/data/users";
import { readStorage, removeStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import { generateId } from "@/lib/utils";
import type {
  CartItem,
  Coupon,
  Order,
  OrderStatus,
  Product,
  ShippingAddress,
  ShippingMethod,
  ToastMessage,
  ToastType,
  User,
} from "@/types";

interface StoredRegisteredUser {
  user: User;
  password: string;
}

export interface CreateDemoOrderInput {
  shippingAddress: ShippingAddress;
  shippingMethod: ShippingMethod;
}

interface StoreContextValue {
  isHydrated: boolean;

  // Catalog
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  resetCatalog: () => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  appliedCoupon: Coupon | null;
  discountAmount: number;
  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  addToCart: (productId: string, quantity?: number, selectedVariant?: string, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, selectedVariant?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, selectedVariant?: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist
  wishlist: string[];
  wishlistCount: number;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  clearWishlist: () => void;

  // Auth
  user: User | null;
  login: (email: string, password: string) => { ok: boolean; message: string; user?: User };
  loginDemo: (role: "customer" | "admin") => User;
  signup: (name: string, email: string, password: string) => { ok: boolean; message: string; user?: User };
  logout: () => void;

  // Orders
  orders: Order[];
  createDemoOrder: (input: CreateDemoOrderInput) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrderById: (orderId: string) => Order | undefined;

  // Toasts
  toasts: ToastMessage[];
  showToast: (title: string, description?: string, type?: ToastType) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function computeDiscount(subtotal: number, coupon: Coupon | null): number {
  if (!coupon || subtotal < coupon.minSubtotal) return 0;
  if (coupon.discountType === "percentage") {
    return Math.round(subtotal * (coupon.value / 100) * 100) / 100;
  }
  return Math.min(subtotal, coupon.value);
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<StoredRegisteredUser[]>([]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  // Hydrate persisted state once on mount
  useEffect(() => {
    const hydrate = () => {
      const savedProducts = readStorage<Product[] | null>(STORAGE_KEYS.CATALOG, null);

if (
  savedProducts &&
  Array.isArray(savedProducts) &&
  savedProducts.some(
    (product) =>
      product.id.startsWith("uarsh-") &&
      product.category === "womens-clothing"
  )
) {
  const migratedProducts = savedProducts.map((product) => {
  const initialProduct = INITIAL_PRODUCTS.find(
    (item) => item.id === product.id
  );

  if (
    product.id.startsWith("uarsh-") &&
    !product.stockBySize &&
    initialProduct?.stockBySize
  ) {
    return {
      ...product,
      stockCount: 30,
      stockBySize: initialProduct.stockBySize,
    };
  }

  return product;
});

setProducts(migratedProducts);
} else {
  setProducts(INITIAL_PRODUCTS);
}
      setCart(readStorage<CartItem[]>(STORAGE_KEYS.CART, []));
      setWishlist(readStorage<string[]>(STORAGE_KEYS.WISHLIST, []));
      setAppliedCoupon(readStorage<Coupon | null>(STORAGE_KEYS.COUPON, null));
      setUser(readStorage<User | null>(STORAGE_KEYS.AUTH_USER, null));
      setRegisteredUsers(
        readStorage<StoredRegisteredUser[]>(STORAGE_KEYS.REGISTERED_USERS, [])
      );
      const savedOrders = readStorage<Order[] | null>(STORAGE_KEYS.ORDERS, null);
      if (savedOrders && Array.isArray(savedOrders) && savedOrders.length > 0) {
        setOrders(savedOrders);
      }
      setIsHydrated(true);
    };

    const rafId = window.requestAnimationFrame(hydrate);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Persist changes after hydration
  useEffect(() => {
    if (!isHydrated) return;
    writeStorage(STORAGE_KEYS.CATALOG, products);
  }, [products, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    writeStorage(STORAGE_KEYS.CART, cart);
  }, [cart, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    writeStorage(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    if (appliedCoupon) {
      writeStorage(STORAGE_KEYS.COUPON, appliedCoupon);
    } else {
      removeStorage(STORAGE_KEYS.COUPON);
    }
  }, [appliedCoupon, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    if (user) {
      writeStorage(STORAGE_KEYS.AUTH_USER, user);
    } else {
      removeStorage(STORAGE_KEYS.AUTH_USER);
    }
  }, [user, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    writeStorage(STORAGE_KEYS.REGISTERED_USERS, registeredUsers);
  }, [registeredUsers, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    writeStorage(STORAGE_KEYS.ORDERS, orders);
  }, [orders, isHydrated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, description?: string, type: ToastType = "info") => {
      const id = generateId("toast");
      setToasts((prev) => [...prev.slice(-3), { id, title, description, type }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3800);
    },
    [dismissToast]
  );

  // Catalog actions
  const addProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => [product, ...prev]);
      showToast("Product Added", `${product.name} is now live in the catalog.`, "success");
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (updated: Product) => {
      setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      showToast("Product Updated", `${updated.name} changes saved.`, "success");
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast("Product Removed", "Catalog entry deleted.", "info");
    },
    [showToast]
  );

  const resetCatalog = useCallback(() => {
    setProducts(INITIAL_PRODUCTS);
    showToast("Catalog Reset", "Restored the 14 curated Maison pieces.", "info");
  }, [showToast]);

  // Cart actions
  const openCartDrawer = useCallback(() => setIsCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setIsCartDrawerOpen(false), []);

  const addToCart = useCallback(
    (productId: string, quantity = 1, selectedVariant?: string, openDrawer = true) => {
      const product = products.find((p) => p.id === productId);
      if (!product) {
        showToast("Unavailable", "This product could not be found.", "error");
        return;
      }
      const variant = selectedVariant ?? product.variants?.[0];
const maxStock = product.stockBySize?.[variant ?? ""] ?? product.stockCount;

if (!product.inStock || maxStock <= 0) {
        showToast("Out of Stock", `${product.name} is currently out of stock.`, "warning");
        return;
      }

      

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.selectedVariant === variant
        );
        if (idx >= 0) {
          const nextQty = Math.min(maxStock, prev[idx].quantity + quantity);
          return prev.map((item, i) => (i === idx ? { ...item, quantity: nextQty } : item));
        }
        return [
          ...prev,
          {
            productId,
            quantity: Math.min(maxStock, quantity),
            selectedVariant: variant,
          },
        ];
      });

      showToast(
        "Added to Bag",
        `${product.name}${variant ? ` (${variant})` : ""}`,
        "success"
      );
      if (openDrawer) {
        setIsCartDrawerOpen(true);
      }
    },
    [products, showToast]
  );

  const removeFromCart = useCallback(
    (productId: string, selectedVariant?: string) => {
      setCart((prev) =>
        prev.filter(
          (item) =>
            !(
              item.productId === productId &&
              (selectedVariant === undefined || item.selectedVariant === selectedVariant)
            )
        )
      );
      showToast("Removed from Bag", "Item removed from your shopping bag.", "info");
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: string, quantity: number, selectedVariant?: string) => {
      if (quantity <= 0) {
        removeFromCart(productId, selectedVariant);
        return;
      }
      const product = products.find((p) => p.id === productId);
      const maxStock =
  product?.stockBySize?.[selectedVariant ?? ""] ?? product?.stockCount ?? 99;
      const clamped = Math.max(1, Math.min(maxStock, quantity));

      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId &&
          (selectedVariant === undefined || item.selectedVariant === selectedVariant)
            ? { ...item, quantity: clamped }
            : item
        )
      );
    },
    [products, removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart, products]);

  const discountAmount = useMemo(
    () => computeDiscount(cartSubtotal, appliedCoupon),
    [cartSubtotal, appliedCoupon]
  );

  const applyCoupon = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const code = rawCode.trim().toUpperCase();
      if (!code) {
        return { ok: false, message: "Please enter a privilege code." };
      }
      const found = DEMO_COUPONS.find((c) => c.code === code);
      if (!found) {
        showToast("Invalid Code", `"${code}" is not a recognized demo privilege code.`, "error");
        return {
          ok: false,
          message: `Code "${code}" not found. Try LUXE10, ATELIER20, or PRIVATE500.`,
        };
      }
      if (cartSubtotal < found.minSubtotal) {
        const msg = `${found.code} requires a minimum bag subtotal of $${found.minSubtotal.toLocaleString()}.`;
        showToast("Minimum Not Met", msg, "warning");
        return { ok: false, message: msg };
      }
      setAppliedCoupon(found);
      showToast("Privilege Applied", `${found.code} — ${found.description}`, "success");
      return { ok: true, message: `${found.description} applied.` };
    },
    [cartSubtotal, showToast]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    showToast("Code Removed", "Privilege code removed from your bag.", "info");
  }, [showToast]);

  // Wishlist actions
  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = products.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast("Removed from Wishlist", product?.name ?? "Saved piece removed.", "info");
          return prev.filter((id) => id !== productId);
        }
        showToast("Saved to Wishlist", product?.name ?? "Added to your private curation.", "success");
        return [...prev, productId];
      });
    },
    [products, showToast]
  );

  const removeFromWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast("Removed from Wishlist", "Piece removed from saved items.", "info");
    },
    [showToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    showToast("Wishlist Cleared", "All saved items have been cleared.", "info");
  }, [showToast]);

  // Auth actions
  const login = useCallback(
    (email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      const demoMatch = DEMO_ACCOUNTS.find(
        (acc) => acc.user.email.toLowerCase() === normalized && acc.demoPassword === password
      );
      if (demoMatch) {
        setUser(demoMatch.user);
        showToast("Welcome Back", `Signed in as ${demoMatch.user.name} (Demo).`, "success");
        return { ok: true, message: "Signed in to demo account.", user: demoMatch.user };
      }

      const regMatch = registeredUsers.find(
        (rec) => rec.user.email.toLowerCase() === normalized && rec.password === password
      );
      if (regMatch) {
        setUser(regMatch.user);
        showToast("Welcome Back", `Signed in as ${regMatch.user.name}.`, "success");
        return { ok: true, message: "Signed in successfully.", user: regMatch.user };
      }

      showToast("Authentication Failed", "Invalid email or password for demo session.", "error");
      return {
        ok: false,
        message: "Invalid credentials. Use one of the Demo Accounts below or register a new demo profile.",
      };
    },
    [registeredUsers, showToast]
  );

  const loginDemo = useCallback(
    (role: "customer" | "admin"): User => {
      const match = DEMO_ACCOUNTS.find((acc) => acc.user.role === role) ?? DEMO_ACCOUNTS[0];
      setUser(match.user);
      showToast(
        role === "admin" ? "Admin Demo Active" : "Customer Demo Active",
        `Signed in as ${match.user.name}.`,
        "success"
      );
      return match.user;
    },
    [showToast]
  );

  const signup = useCallback(
    (name: string, email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      const existsInDemo = DEMO_ACCOUNTS.some((acc) => acc.user.email.toLowerCase() === normalized);
      const existsInReg = registeredUsers.some((rec) => rec.user.email.toLowerCase() === normalized);

      if (existsInDemo || existsInReg) {
        return {
          ok: false,
          message: "An account with this email already exists in the demo session.",
        };
      }

      const newUser: User = {
        id: generateId("usr"),
        name: name.trim(),
        email: normalized,
        role: "customer",
        tier: "Maison Member",
        isDemo: true,
        createdAt: new Date().toISOString(),
      };

      setRegisteredUsers((prev) => [...prev, { user: newUser, password }]);
      setUser(newUser);
      showToast("Account Created", `Welcome to LuxeCart, ${newUser.name}.`, "success");
      return { ok: true, message: "Demo account created.", user: newUser };
    },
    [registeredUsers, showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast("Signed Out", "Your session has ended.", "info");
  }, [showToast]);

  // Orders
  const createDemoOrder = useCallback(
    ({ shippingAddress, shippingMethod }: CreateDemoOrderInput): Order | null => {
      if (cart.length === 0) return null;

      const items = cart
        .map((item) => {
          const product = products.find((p) => p.id === item.productId);
          if (!product) return null;
          return {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.image,
            price: product.price,
            quantity: item.quantity,
            selectedVariant: item.selectedVariant,
            sku: product.sku,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      if (items.length === 0) return null;

      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const discount = computeDiscount(subtotal, appliedCoupon);
      const shippingCost = shippingMethod === "express-insured" ? 45 : 0;
      const taxable = Math.max(0, subtotal - discount);
      const tax = Math.round(taxable * 0.08 * 100) / 100;
      const total = Math.round((taxable + shippingCost + tax) * 100) / 100;

      const randomDigits = Math.floor(1000 + Math.random() * 9000);
      const newOrder: Order = {
        id: generateId("ord"),
        orderNumber: `LC-2026-${randomDigits}`,
        userId: user?.id,
        customerEmail: shippingAddress.email,
        customerName: shippingAddress.fullName,
        items,
        subtotal,
        discount,
        couponCode: discount > 0 ? appliedCoupon?.code : undefined,
        shippingCost,
        shippingMethod,
        tax,
        total,
        shippingAddress,
        status: "Pending Review",
        paymentStatus: "TEST_MODE_UNPAID",
        paymentNotice:
          "Test Mode Order — Payment integration is disabled; no real payment was processed or charged.",
        createdAt: new Date().toISOString(),
      };

      setOrders((prev) => [newOrder, ...prev]);

      // Update local demo stock levels
      setProducts((prev) =>
        prev.map((prod) => {
          const orderedQty = items
            .filter((i) => i.productId === prod.id)
            .reduce((s, i) => s + i.quantity, 0);
          if (orderedQty === 0) return prod;
          const nextStock = Math.max(0, prod.stockCount - orderedQty);
          return {
            ...prod,
            stockCount: nextStock,
            inStock: nextStock > 0,
          };
        })
      );

      setCart([]);
      setAppliedCoupon(null);
      showToast(
        "Demo Order Recorded",
        `Order ${newOrder.orderNumber} saved in Test Mode (no charge).`,
        "success"
      );
      return newOrder;
    },
    [cart, products, appliedCoupon, user, showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setOrders((prev) =>
        prev.map((order) => (order.id === orderId ? { ...order, status } : order))
      );
      showToast("Order Status Updated", `Order marked as ${status}.`, "success");
    },
    [showToast]
  );

  const getOrderById = useCallback(
    (orderId: string) => orders.find((o) => o.id === orderId || o.orderNumber === orderId),
    [orders]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      isHydrated,
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      resetCatalog,
      cart,
      cartCount,
      cartSubtotal,
      appliedCoupon,
      discountAmount,
      isCartDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      wishlist,
      wishlistCount: wishlist.length,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      user,
      login,
      loginDemo,
      signup,
      logout,
      orders,
      createDemoOrder,
      updateOrderStatus,
      getOrderById,
      toasts,
      showToast,
      dismissToast,
    }),
    [
      isHydrated,
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      resetCatalog,
      cart,
      cartCount,
      cartSubtotal,
      appliedCoupon,
      discountAmount,
      isCartDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      wishlist,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      user,
      login,
      loginDemo,
      signup,
      logout,
      orders,
      createDemoOrder,
      updateOrderStatus,
      getOrderById,
      toasts,
      showToast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
