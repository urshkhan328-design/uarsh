"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Info, Package } from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatDateTime, formatPrice } from "@/lib/format";

export function OrderConfirmationClient() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const { isHydrated, getOrderById, orders } = useStore();

  if (!isHydrated) {
    return (
      <div className="luxury-container py-16 animate-pulse space-y-6">
        <div className="h-12 w-72 bg-[#EAE4D7]" />
        <div className="h-80 w-full bg-[#EAE4D7]" />
      </div>
    );
  }

  const order = (orderId ? getOrderById(orderId) : undefined) ?? orders[0];

  if (!order) {
    return (
      <div className="luxury-container py-20 text-center space-y-4">
        <h1 className="font-editorial text-4xl">Order Record Not Found</h1>
        <p className="text-sm text-[#6E6A63]">
          No recent demo order was found in this browser session.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-16 bg-[#FAF8F4] flex-1">
      <div className="luxury-container max-w-4xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-black/10 p-8 sm:p-10 space-y-6"
        >
          {/* Confirmation Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#9C7938]">
                <CheckCircle2 className="w-4 h-4" />
                Demo Reservation Recorded
              </div>
              <h1 className="font-editorial text-4xl sm:text-5xl font-normal">
                Thank You, {order.customerName.split(" ")[0]}
              </h1>
              <p className="text-xs text-[#6E6A63]">
                Reference{" "}
                <span className="font-mono text-[#0B0B0B] font-semibold">
                  {order.orderNumber}
                </span>{" "}
                · Recorded on {formatDateTime(order.createdAt)}
              </p>
            </div>

            <div className="px-4 py-2 bg-[#F3EFE6] border border-[#C5A059]/40 text-xs uppercase tracking-[0.16em] self-start">
              Status: <span className="font-semibold">{order.status}</span>
            </div>
          </div>

          {/* Honest Test Mode Payment Banner */}
          <div className="bg-[#0B0B0B] text-[#FAF8F4] p-5 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-xs sm:text-sm">
              <p className="font-semibold text-[#D8B979] uppercase tracking-[0.14em] text-xs">
                Payment Integration Disabled — Test Mode ({order.paymentStatus})
              </p>
              <p className="text-white/80 leading-relaxed">
                {order.paymentNotice} No real payment has been processed or charged.
              </p>
            </div>
          </div>

          {/* Shipping & Courier */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-2">
            <div className="space-y-1.5 text-sm">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9C7938]">
                Delivery Destination
              </p>
              <p className="font-semibold">{order.shippingAddress.fullName}</p>
              <p className="text-[#6E6A63]">{order.shippingAddress.street}</p>
              {order.shippingAddress.apartment && (
                <p className="text-[#6E6A63]">{order.shippingAddress.apartment}</p>
              )}
              <p className="text-[#6E6A63]">
                {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                {order.shippingAddress.postalCode}
              </p>
              <p className="text-[#6E6A63]">{order.shippingAddress.country}</p>
              <p className="text-xs text-[#6E6A63] pt-1">{order.shippingAddress.email}</p>
            </div>

            <div className="space-y-1.5 text-sm">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9C7938]">
                Courier & Handling
              </p>
              <p className="font-semibold flex items-center gap-2">
                <Package className="w-4 h-4 text-[#C5A059]" />
                {order.shippingMethod === "express-insured"
                  ? "Express Insured Air Courier"
                  : "Complimentary White-Glove Courier"}
              </p>
              {order.shippingAddress.deliveryNotes && (
                <p className="text-xs text-[#6E6A63] pt-1">
                  Notes: {order.shippingAddress.deliveryNotes}
                </p>
              )}
            </div>
          </div>

          {/* Items */}
          <div className="border-t border-black/10 pt-6 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.22em] text-[#6E6A63]">
              Reserved Creations
            </h2>
            <ul className="divide-y divide-black/8 border border-black/10">
              {order.items.map((item) => (
                <li
                  key={`${item.productId}-${item.selectedVariant ?? "default"}`}
                  className="p-4 flex items-center gap-4"
                >
                  <div className="relative w-16 h-20 bg-[#F1ECE2] shrink-0 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${item.slug}`}
                      className="font-editorial text-lg hover:text-[#9C7938]"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#6E6A63]">
                      {item.selectedVariant ? `${item.selectedVariant} · ` : ""}Qty{" "}
                      {item.quantity} · SKU {item.sku}
                    </p>
                  </div>
                  <p className="text-sm font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Totals */}
          <div className="bg-[#FAF8F4] border border-black/10 p-5 space-y-2 text-sm">
            <div className="flex justify-between text-[#6E6A63]">
              <span>Subtotal</span>
              <span className="text-[#0B0B0B]">{formatPrice(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-800">
                <span>Discount ({order.couponCode})</span>
                <span>-{formatPrice(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#6E6A63]">
              <span>Courier</span>
              <span className="text-[#0B0B0B]">
                {order.shippingCost === 0
                  ? "Complimentary"
                  : formatPrice(order.shippingCost)}
              </span>
            </div>
            <div className="flex justify-between text-[#6E6A63]">
              <span>Estimated Tax</span>
              <span className="text-[#0B0B0B]">{formatPrice(order.tax)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-3 border-t border-black/10">
              <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                Total Estimate (Unpaid / Test Mode)
              </span>
              <span className="font-editorial text-3xl font-semibold">
                {formatPrice(order.total)}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/account"
              className="px-7 py-3.5 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors inline-flex items-center gap-2"
            >
              View in Customer Account <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/shop"
              className="px-7 py-3.5 border border-black/20 bg-white text-[#0B0B0B] text-xs uppercase tracking-[0.2em] hover:border-[#0B0B0B] transition-colors"
            >
              Continue Exploring
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
