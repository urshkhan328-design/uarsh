"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import {
  ArrowRight,
  Heart,
  LogOut,
  MapPin,
  Package,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatDateTime, formatPrice } from "@/lib/format";

export function AccountClient() {
  const { isHydrated, user, orders, wishlistCount, logout, loginDemo } = useStore();

  const userOrders = useMemo(() => {
    if (!user) return [];
    return orders.filter(
      (o) =>
        o.userId === user.id ||
        o.customerEmail.toLowerCase() === user.email.toLowerCase()
    );
  }, [orders, user]);

  if (!isHydrated) {
    return (
      <div className="luxury-container py-16 animate-pulse space-y-6">
        <div className="h-10 w-64 bg-[#EAE4D7]" />
        <div className="h-64 w-full bg-[#EAE4D7]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="py-16 lg:py-24 bg-[#FAF8F4] flex-1">
        <div className="luxury-container max-w-2xl">
          <div className="bg-white border border-black/10 p-8 sm:p-12 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#F1ECE2] text-[#9C7938] mx-auto flex items-center justify-center">
              <UserIcon className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9C7938]">
                Private Client Salon
              </p>
              <h1 className="font-editorial text-4xl">Sign In to Your Account</h1>
              <p className="text-sm text-[#6E6A63] max-w-md mx-auto">
                Sign in to inspect your order history, default white-glove
                delivery address, and private client privileges.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/login"
                className="px-7 py-3.5 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors"
              >
                Go to Sign In
              </Link>
              <button
                type="button"
                onClick={() => loginDemo("customer")}
                className="px-7 py-3.5 border border-[#C5A059] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] hover:bg-[#F3EFE6] transition-colors"
              >
                Use Demo Customer (Claire)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-16 bg-[#FAF8F4] flex-1">
      <div className="luxury-container space-y-10">
        {/* Header */}
        <div className="border-b border-black/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#9C7938]">
                {user.tier}
              </span>
              {user.isDemo && (
                <span className="px-2 py-0.5 bg-[#0B0B0B] text-[#D8B979] text-[10px] uppercase tracking-[0.16em]">
                  Demo Account
                </span>
              )}
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal">
              Welcome, {user.name}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {user.role === "admin" && (
              <Link
                href="/admin"
                className="px-5 py-2.5 bg-[#C5A059] text-[#0B0B0B] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D8B979] inline-flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" /> Admin Dashboard
              </Link>
            )}
            <button
              type="button"
              onClick={logout}
              className="px-5 py-2.5 border border-black/20 bg-white text-xs uppercase tracking-[0.18em] hover:border-red-700 hover:text-red-700 transition-colors inline-flex items-center gap-2"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Profile Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-black/10 p-6 space-y-4">
              <h2 className="font-editorial text-2xl border-b border-black/8 pb-3">
                Client Profile
              </h2>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-[#6E6A63]">Name:</span>{" "}
                  <span className="font-medium">{user.name}</span>
                </p>
                <p>
                  <span className="text-[#6E6A63]">Email:</span>{" "}
                  <span className="font-medium">{user.email}</span>
                </p>
                <p>
                  <span className="text-[#6E6A63]">Role:</span>{" "}
                  <span className="uppercase font-mono text-xs">{user.role}</span>
                </p>
              </div>

              {user.defaultAddress && (
                <div className="pt-3 border-t border-black/8 space-y-1 text-xs text-[#6E6A63]">
                  <p className="uppercase tracking-[0.18em] text-[#9C7938] flex items-center gap-1.5 font-semibold mb-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Saved Delivery Address
                  </p>
                  <p className="text-[#0B0B0B] font-medium">
                    {user.defaultAddress.street}
                  </p>
                  <p>
                    {user.defaultAddress.city}, {user.defaultAddress.state}{" "}
                    {user.defaultAddress.postalCode}
                  </p>
                  <p>{user.defaultAddress.country}</p>
                </div>
              )}
            </div>

            <div className="bg-[#0B0B0B] text-[#FAF8F4] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-[#C5A059]">
                  Saved Wishlist
                </span>
                <Heart className="w-4 h-4 text-[#C5A059]" />
              </div>
              <p className="font-editorial text-3xl">
                {wishlistCount} {wishlistCount === 1 ? "Piece" : "Pieces"}
              </p>
              <Link
                href="/wishlist"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D8B979] hover:underline"
              >
                Manage Wishlist <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>

          {/* Order History */}
          <section className="lg:col-span-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-3xl">
                Order Archive ({userOrders.length})
              </h2>
              <Link
                href="/shop"
                className="text-xs uppercase tracking-[0.18em] text-[#9C7938] hover:text-[#0B0B0B]"
              >
                + Acquire More Pieces
              </Link>
            </div>

            {userOrders.length === 0 ? (
              <div className="bg-white border border-black/10 p-12 text-center space-y-4">
                <Package className="w-8 h-8 text-[#9C7938] mx-auto" />
                <h3 className="font-editorial text-2xl">No Orders Yet</h3>
                <p className="text-sm text-[#6E6A63] max-w-md mx-auto">
                  Orders placed during Test Mode checkout will appear here
                  automatically.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.18em]"
                >
                  Explore Catalog
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {userOrders.map((order) => (
                  <article
                    key={order.id}
                    className="bg-white border border-black/10 p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 pb-4">
                      <div>
                        <p className="font-mono text-sm font-semibold">
                          {order.orderNumber}
                        </p>
                        <p className="text-xs text-[#6E6A63]">
                          Placed {formatDateTime(order.createdAt)} ·{" "}
                          <span className="font-mono text-[#9C7938]">
                            {order.paymentStatus}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-[#F3EFE6] border border-[#C5A059]/40 text-xs uppercase tracking-[0.14em]">
                          {order.status}
                        </span>
                        <span className="font-editorial text-2xl font-semibold">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {order.items.map((item) => (
                        <div
                          key={`${item.productId}-${item.selectedVariant ?? "default"}`}
                          className="flex items-center gap-3 p-2.5 bg-[#FAF8F4] border border-black/6"
                        >
                          <div className="relative w-12 h-14 bg-[#F1ECE2] shrink-0 overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <Link
                              href={`/product/${item.slug}`}
                              className="text-sm font-medium hover:text-[#9C7938] line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-[#6E6A63]">
                              Qty {item.quantity} · {formatPrice(item.price)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 text-xs text-[#6E6A63]">
                      <span>{order.paymentNotice}</span>
                      <Link
                        href={`/order-confirmation?orderId=${encodeURIComponent(order.id)}`}
                        className="text-[#0B0B0B] font-semibold uppercase tracking-[0.14em] hover:text-[#9C7938] shrink-0 ml-4"
                      >
                        View Receipt
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
