"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { DEMO_COUPONS } from "@/data/coupons";
import { useStore } from "@/hooks/useStore";
import { formatPrice } from "@/lib/format";

export function CartClient() {
  const {
    isHydrated,
    cart,
    products,
    cartSubtotal,
    appliedCoupon,
    discountAmount,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const resolvedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const handleApplyCoupon = (e: FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput("");
  };

  const handleQuickCode = (code: string) => {
    setCouponInput(code);
    const res = applyCoupon(code);
    setCouponFeedback(res);
    if (res.ok) setCouponInput("");
  };

  if (!isHydrated) {
    return (
      <div className="luxury-container py-16 animate-pulse space-y-6">
        <div className="h-10 w-64 bg-[#EAE4D7]" />
        <div className="h-64 w-full bg-[#EAE4D7]" />
      </div>
    );
  }

  const taxable = Math.max(0, cartSubtotal - discountAmount);
  const estimatedTax = Math.round(taxable * 0.08 * 100) / 100;
  const estimatedTotal = Math.round((taxable + estimatedTax) * 100) / 100;

  return (
    <div className="py-12 lg:py-16 bg-[#FAF8F4] flex-1">
      <div className="luxury-container space-y-10">
        <div className="border-b border-black/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9C7938] mb-1">
              Client Selection
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal">
              Shopping Bag
            </h1>
          </div>
          {resolvedItems.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs uppercase tracking-[0.18em] text-[#6E6A63] hover:text-red-700 transition-colors self-start sm:self-auto"
            >
              Clear Shopping Bag
            </button>
          )}
        </div>

        {resolvedItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-black/10 py-20 px-6 text-center space-y-5"
          >
            <div className="w-16 h-16 rounded-full bg-[#F1ECE2] text-[#9C7938] mx-auto flex items-center justify-center">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h2 className="font-editorial text-3xl text-[#0B0B0B]">
              Your Shopping Bag is Empty
            </h2>
            <p className="text-sm text-[#6E6A63] max-w-md mx-auto">
              Curate your wardrobe and living space from our seasonal collections, or
              revisit your saved pieces.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/shop"
                className="px-7 py-3.5 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors inline-flex items-center gap-2"
              >
                Explore Shop <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/wishlist"
                className="px-7 py-3.5 border border-black/20 bg-white text-[#0B0B0B] text-xs uppercase tracking-[0.2em] hover:border-[#0B0B0B] transition-colors"
              >
                View Wishlist
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Items Column */}
            <div className="lg:col-span-8 bg-white border border-black/10 divide-y divide-black/10">
              {resolvedItems.map(({ product, quantity, selectedVariant }) => (
                <div
                  key={`${product.id}-${selectedVariant ?? "default"}`}
                  className="p-6 flex flex-col sm:flex-row gap-6"
                >
                  <Link
                    href={`/product/${product.slug}`}
                    className="relative w-full sm:w-28 aspect-[4/5] bg-[#F1ECE2] border border-black/8 shrink-0 overflow-hidden"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 120px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#9C7938]">
                          {product.categoryLabel} · SKU {product.sku}
                        </p>
                        <Link
                          href={`/product/${product.slug}`}
                          className="font-editorial text-2xl text-[#0B0B0B] hover:text-[#9C7938] transition-colors"
                        >
                          {product.name}
                        </Link>
                        {selectedVariant && (
                          <p className="text-xs text-[#6E6A63] mt-1">
                            Selection: {selectedVariant}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id, selectedVariant)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#6E6A63] hover:text-red-700 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-black/6">
                      <div className="inline-flex items-center border border-black/15">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(product.id, quantity - 1, selectedVariant)
                          }
                          aria-label="Decrease quantity"
                          className="p-2 hover:bg-[#F1ECE2] transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-4 text-xs font-mono font-medium">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(product.id, quantity + 1, selectedVariant)
                          }
                          aria-label="Increase quantity"
                          className="p-2 hover:bg-[#F1ECE2] transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-base font-semibold text-[#0B0B0B]">
                          {formatPrice(product.price * quantity)}
                        </p>
                        {quantity > 1 && (
                          <p className="text-xs text-[#6E6A63]">
                            {formatPrice(product.price)} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Column */}
            <aside className="lg:col-span-4 bg-white border border-black/10 p-6 space-y-6">
              <h2 className="font-editorial text-2xl border-b border-black/10 pb-3">
                Order Summary
              </h2>

              {/* Demo Coupon Box */}
              <div className="space-y-3">
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <label
                    htmlFor="cart-coupon"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#6E6A63]"
                  >
                    Demo Privilege Code
                  </label>
                  <div className="flex">
                    <input
                      id="cart-coupon"
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="e.g. LUXE10"
                      className="flex-1 px-3.5 py-2.5 bg-[#FAF8F4] border border-black/15 text-xs font-mono uppercase focus:outline-none focus:border-[#C5A059]"
                    />
                    <button
                      type="submit"
                      className="px-4 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.16em] hover:bg-[#9C7938] transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                </form>

                {couponFeedback && (
                  <p
                    className={`text-xs ${
                      couponFeedback.ok ? "text-emerald-800" : "text-red-700"
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}

                {appliedCoupon && (
                  <div className="flex items-center justify-between px-3 py-2 bg-[#F3EFE6] border border-[#C5A059]/40 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Tag className="w-3.5 h-3.5 text-[#9C7938]" />
                      <span className="font-mono">{appliedCoupon.code}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removeCoupon();
                        setCouponFeedback(null);
                      }}
                      aria-label="Remove coupon"
                      className="text-[#6E6A63] hover:text-[#0B0B0B]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="pt-1 space-y-1.5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#6E6A63]">
                    Available Demo Codes:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {DEMO_COUPONS.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => handleQuickCode(c.code)}
                        className="px-2.5 py-1 bg-[#FAF8F4] border border-black/12 text-[11px] font-mono hover:border-[#C5A059] transition-colors"
                        title={`${c.description} (Min $${c.minSubtotal})`}
                      >
                        {c.code}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-3 pt-4 border-t border-black/10 text-sm">
                <div className="flex justify-between text-[#6E6A63]">
                  <span>Subtotal</span>
                  <span className="text-[#0B0B0B] font-medium">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-800">
                    <span>Privilege Discount</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#6E6A63]">
                  <span>White-Glove Courier</span>
                  <span className="text-[#0B0B0B]">Complimentary</span>
                </div>

                <div className="flex justify-between text-[#6E6A63]">
                  <span>Estimated Tax (8%)</span>
                  <span className="text-[#0B0B0B]">{formatPrice(estimatedTax)}</span>
                </div>

                <div className="flex justify-between items-baseline pt-3 border-t border-black/10">
                  <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                    Estimated Total
                  </span>
                  <span className="font-editorial text-3xl font-semibold">
                    {formatPrice(estimatedTotal)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full py-4 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors inline-flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>

              <p className="text-[11px] text-[#6E6A63] flex items-start gap-2 leading-relaxed">
                <Lock className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                Checkout operates in Test Mode only. Payment integration is disabled; no real payment is taken.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
