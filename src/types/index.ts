export type CategorySlug =
  | "mens-clothing"
  | "womens-clothing";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  priceOnRequest?: boolean;
  compareAtPrice?: number;
  category: CategorySlug;
  categoryLabel: string;
  rating: number;
  reviewCount: number;
  image: string;
  gallery?: string[];
  badge?: "Atelier" | "Limited Edition" | "Bestseller" | "New Arrival";
  variants?: string[];
  availableSizes?: string[];
  inStock: boolean;
  stockCount: number;
  stockBySize?: Record<string, number>;
  featured: boolean;
  sku: string;
  origin: string;
  materials: string;
  specs: ProductSpec[];
  createdAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedVariant?: string;
}

export interface Coupon {
  code: string;
  description: string;
  discountType: "percentage" | "fixed";
  value: number;
  minSubtotal: number;
}

export type UserRole = "customer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  tier: "Private Client" | "Maison Member" | "Atelier Director";
  isDemo: boolean;
  phone?: string;
  defaultAddress?: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  createdAt: string;
}

export type OrderStatus =
  | "Pending Review"
  | "Atelier Preparing"
  | "Dispatched"
  | "Delivered"
  | "Cancelled";

export type PaymentModeStatus = "TEST_MODE_UNPAID" | "PAYMENT_DISABLED_DEMO";

export interface OrderItemSnapshot {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  selectedVariant?: string;
  sku: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  deliveryNotes?: string;
}

export type ShippingMethod = "white-glove" | "express-insured";

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customerEmail: string;
  customerName: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingCost: number;
  shippingMethod: ShippingMethod;
  tax: number;
  total: number;
  shippingAddress: ShippingAddress;
  status: OrderStatus;
  paymentStatus: PaymentModeStatus;
  paymentNotice: string;
  createdAt: string;
}

export type ToastType = "success" | "error" | "info" | "warning";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: ToastType;
}