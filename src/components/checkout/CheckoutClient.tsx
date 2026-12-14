"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertTriangle,
  ArrowLeft,
  Lock,
  ShieldAlert,
  ShoppingBag,
  Tag,
} from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatPrice } from "@/lib/format";
import { checkoutSchema, type CheckoutFormValues } from "@/lib/validations";

export function CheckoutClient() {
  const router = useRouter();
  const {
    isHydrated,
    cart,
    products,
    cartSubtotal,
    appliedCoupon,
    discountAmount,
    applyCoupon,
    removeCoupon,
    user,
    createDemoOrder,
  } = useStore();

  const [couponCode, setCouponCode] = useState("");
  const [couponMessage, setCouponMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      street: "",
      apartment: "",
      city: "",
      state: "",
      postalCode: "",
      country: "United States",
      shippingMethod: "white-glove",
      deliveryNotes: "",
      acknowledgeTestMode: false,
    },
  });

  // Pre-fill demo user profile if available
  useEffect(() => {
    if (!isHydrated || !user) return;
    reset((prev) => ({
      ...prev,
      fullName: prev.fullName || user.name,
      email: prev.email || user.email,
      phone: prev.phone || user.phone || "",
      street: prev.street || user.defaultAddress?.street || "",
      city: prev.city || user.defaultAddress?.city || "",
      state: prev.state || user.defaultAddress?.state || "",
      postalCode: prev.postalCode || user.defaultAddress?.postalCode || "",
      country: prev.country || user.defaultAddress?.country || "United States",
    }));
  }, [isHydrated, user, reset]);

  const shippingMethod = watch("shippingMethod");

  const resolvedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (!isHydrated) {
    return (
      <div className="luxury-container py-16 animate-pulse space-y-6">
        <div className="h-10 w-64 bg-[#EAE4D7]" />
        <div className="h-96 w-full bg-[#EAE4D7]" />
      </div>
    );
  }

  if (resolvedItems.length === 0) {
    return (
      <div className="luxury-container py-20 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#F1ECE2] text-[#9C7938] mx-auto flex items-center justify-center">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h1 className="font-editorial text-4xl">Your Bag is Empty</h1>
        <p className="text-sm text-[#6E6A63] max-w-md mx-auto">
          Select one or more pieces before proceeding to test-mode checkout.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em]"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const shippingCost = shippingMethod === "express-insured" ? 45 : 0;
  const taxable = Math.max(0, cartSubtotal - discountAmount);
  const tax = Math.round(taxable * 0.08 * 100) / 100;
  const total = Math.round((taxable + shippingCost + tax) * 100) / 100;

  const onSubmit = (values: CheckoutFormValues) => {
    const order = createDemoOrder({
      shippingMethod: values.shippingMethod,
      shippingAddress: {
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        street: values.street,
        apartment: values.apartment,
        city: values.city,
        state: values.state,
        postalCode: values.postalCode,
        country: values.country,
        deliveryNotes: values.deliveryNotes,
      },
    });
    if (order) {
      router.push(`/order-confirmation?orderId=${encodeURIComponent(order.id)}`);
    }
  };

  return (
    <div className="py-12 lg:py-16 bg-[#FAF8F4] flex-1">
      <div className="luxury-container space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <Link
              href="/cart"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#6E6A63] hover:text-[#0B0B0B] mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Bag
            </Link>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal">
              Atelier Checkout
            </h1>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B0B0B] text-[#D8B979] text-xs uppercase tracking-[0.16em]">
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
            Test Mode · Payment Disabled
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-8">
            {/* Contact & Shipping */}
            <section className="bg-white border border-black/10 p-6 sm:p-8 space-y-6">
              <h2 className="font-editorial text-2xl border-b border-black/8 pb-3">
                1. Client & Delivery Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    {...register("fullName")}
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-700 mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5">
                    Telephone *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-700 mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="street" className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5">
                    Street Address *
                  </label>
                  <input
                    id="street"
                    type="text"
                    {...register("street")}
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                  {errors.street && (
                    <p className="text-xs text-red-700 mt-1">{errors.street.message}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="apartment" className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5">
                    Apartment / Suite (Optional)
                  </label>
                  <input
                    id="apartment"
                    type="text"
                    {...register("apartment")}
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label htmlFor="city" className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5">
                    City *
                  </label>
                  <input
                    id="city"
                    type="text"
                    {...register("city")}
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                  {errors.city && (
                    <p className="text-xs text-red-700 mt-1">{errors.city.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="state" className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5">
                    State / Province *
                  </label>
                  <input
                    id="state"
                    type="text"
                    {...register("state")}
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                  {errors.state && (
                    <p className="text-xs text-red-700 mt-1">{errors.state.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="postalCode" className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5">
                    Postal Code *
                  </label>
                  <input
                    id="postalCode"
                    type="text"
                    {...register("postalCode")}
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                  {errors.postalCode && (
                    <p className="text-xs text-red-700 mt-1">{errors.postalCode.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="country" className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5">
                    Country *
                  </label>
                  <input
                    id="country"
                    type="text"
                    {...register("country")}
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                  {errors.country && (
                    <p className="text-xs text-red-700 mt-1">{errors.country.message}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="deliveryNotes" className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5">
                    Concierge / Delivery Notes
                  </label>
                  <textarea
                    id="deliveryNotes"
                    rows={2}
                    {...register("deliveryNotes")}
                    placeholder="Concierge instructions, preferred delivery window..."
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                  {errors.deliveryNotes && (
                    <p className="text-xs text-red-700 mt-1">{errors.deliveryNotes.message}</p>
                  )}
                </div>
              </div>
            </section>

            {/* Courier Selection */}
            <section className="bg-white border border-black/10 p-6 sm:p-8 space-y-4">
              <h2 className="font-editorial text-2xl border-b border-black/8 pb-3">
                2. Insured Courier Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex items-start gap-3 p-4 border border-black/15 bg-[#FAF8F4] cursor-pointer hover:border-[#C5A059]">
                  <input
                    type="radio"
                    value="white-glove"
                    {...register("shippingMethod")}
                    className="mt-1 accent-[#0B0B0B]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">White-Glove Courier</span>
                      <span className="text-xs font-mono text-emerald-800">Free</span>
                    </div>
                    <p className="text-xs text-[#6E6A63] mt-1">
                      3–5 business days · Signature & bespoke garment care
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 border border-black/15 bg-[#FAF8F4] cursor-pointer hover:border-[#C5A059]">
                  <input
                    type="radio"
                    value="express-insured"
                    {...register("shippingMethod")}
                    className="mt-1 accent-[#0B0B0B]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">Express Insured Air</span>
                      <span className="text-xs font-mono">$45</span>
                    </div>
                    <p className="text-xs text-[#6E6A63] mt-1">
                      1–2 business days · Priority armored transit
                    </p>
                  </div>
                </label>
              </div>
            </section>

            {/* Payment Security (Disabled / Test Mode) */}
            <section className="bg-[#0B0B0B] text-[#FAF8F4] border border-[#C5A059]/40 p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
                    Payment Security Notice
                  </p>
                  <h2 className="font-editorial text-2xl text-white mt-0.5">
                    3. Payment Gateway Disabled (Test Mode Only)
                  </h2>
                </div>
              </div>

              <div className="bg-white/5 border border-white/12 p-4 text-xs sm:text-sm text-white/80 leading-relaxed space-y-2">
                <p className="flex items-center gap-2 text-[#D8B979] font-medium">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Live payment processing is intentionally disabled.
                </p>
                <p>
                  LuxeCart does not collect credit card numbers or simulate fake
                  charges until valid payment processor credentials and a secure
                  server backend are connected. Placing this order records a{" "}
                  <span className="font-mono text-[#D8B979]">TEST_MODE_UNPAID</span>{" "}
                  demo reservation locally in your browser.
                </p>
              </div>

              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  {...register("acknowledgeTestMode")}
                  className="mt-1 accent-[#C5A059] w-4 h-4"
                />
                <span className="text-xs sm:text-sm text-white/85">
                  I understand this is a Test Mode order reservation and no real
                  payment will be processed or charged.
                </span>
              </label>
              {errors.acknowledgeTestMode && (
                <p className="text-xs text-red-400">
                  {errors.acknowledgeTestMode.message}
                </p>
              )}
            </section>
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-5 bg-white border border-black/10 p-6 sm:p-8 space-y-6 lg:sticky lg:top-28">
            <h2 className="font-editorial text-2xl border-b border-black/10 pb-3">
              Bag Summary ({resolvedItems.reduce((a, b) => a + b.quantity, 0)})
            </h2>

            <ul className="divide-y divide-black/8 max-h-80 overflow-y-auto pr-1">
              {resolvedItems.map(({ product, quantity, selectedVariant }) => (
                <li
                  key={`${product.id}-${selectedVariant ?? "default"}`}
                  className="py-3.5 flex gap-3.5"
                >
                  <div className="relative w-16 h-20 bg-[#F1ECE2] border border-black/8 shrink-0 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-editorial text-base leading-snug line-clamp-1">
                      {product.name}
                    </p>
                    {selectedVariant && (
                      <p className="text-xs text-[#6E6A63]">{selectedVariant}</p>
                    )}
                    <div className="flex items-center justify-between mt-1.5 text-xs">
                      <span className="text-[#6E6A63]">Qty {quantity}</span>
                      <span className="font-semibold">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Quick Coupon Input */}
            <div className="pt-2 border-t border-black/10 space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Privilege code (e.g. LUXE10)"
                  aria-label="Privilege code"
                  className="flex-1 px-3 py-2 bg-[#FAF8F4] border border-black/15 text-xs font-mono uppercase focus:outline-none focus:border-[#C5A059]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const res = applyCoupon(couponCode);
                    setCouponMessage(res.message);
                    if (res.ok) setCouponCode("");
                  }}
                  className="px-4 py-2 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.16em] hover:bg-[#9C7938]"
                >
                  Apply
                </button>
              </div>
              {couponMessage && (
                <p className="text-xs text-[#6E6A63]">{couponMessage}</p>
              )}
              {appliedCoupon && (
                <div className="flex items-center justify-between text-xs bg-[#F3EFE6] px-3 py-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Tag className="w-3 h-3 text-[#9C7938]" /> {appliedCoupon.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      removeCoupon();
                      setCouponMessage(null);
                    }}
                    className="underline text-[#6E6A63] hover:text-[#0B0B0B]"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-2.5 pt-3 border-t border-black/10 text-sm">
              <div className="flex justify-between text-[#6E6A63]">
                <span>Subtotal</span>
                <span className="text-[#0B0B0B]">{formatPrice(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <span>Privilege Discount</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6E6A63]">
                <span>Courier</span>
                <span className="text-[#0B0B0B]">
                  {shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-[#6E6A63]">
                <span>Estimated Tax (8%)</span>
                <span className="text-[#0B0B0B]">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-black/10">
                <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                  Order Estimate
                </span>
                <span className="font-editorial text-3xl font-semibold">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C5A059] hover:text-[#0B0B0B] disabled:opacity-50 transition-colors"
            >
              {isSubmitting
                ? "Recording Test Order..."
                : "Place Demo Order (Test Mode — No Charge)"}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
