"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowRight, Lock } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useStore } from "@/hooks/useStore";

export function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      showToast("Invalid Email", "Please enter a valid email address for Private Dispatches.", "error");
      return;
    }
    showToast(
      "Welcome to the Private List",
      `${email.trim()} has been added to LuxeCart seasonal previews (demo).`,
      "success"
    );
    setEmail("");
  };

  return (
    <footer className="bg-[#0B0B0B] text-[#FAF8F4] border-t border-white/10 mt-auto">
      <div className="luxury-container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5 space-y-5">
            <Link
              href="/"
              className="font-editorial text-3xl tracking-[0.22em] font-semibold uppercase inline-block"
            >
              Luxe<span className="text-[#C5A059]">Cart</span>
            </Link>
            <p className="text-sm text-white/65 leading-relaxed max-w-md">
              An editorial destination for architectural fashion, Swiss horology,
              vegetable-tanned saddlery, and sculptural objects crafted in Europe and Japan.
            </p>

            <form onSubmit={handleSubscribe} className="pt-2 max-w-md">
              <label
                htmlFor="footer-newsletter"
                className="block text-[11px] uppercase tracking-[0.22em] text-[#C5A059] mb-2.5"
              >
                Private Salon Dispatches
              </label>
              <div className="flex border border-white/20 bg-white/5 focus-within:border-[#C5A059] transition-colors">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="px-5 bg-[#C5A059] text-[#0B0B0B] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D7B570] transition-colors inline-flex items-center gap-1.5"
                >
                  Join <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
              Departments
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  All Pieces
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white transition-colors">
                  Test-Mode Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Atelier */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
              Maison Access
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Sign In & Demo Accounts
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-white transition-colors">
                  Create Client Profile
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white transition-colors">
                  Customer Account & Orders
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Admin Atelier Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Payment Security Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
          <p>© 2026 LuxeCart Maison. Curated Demo E-Commerce Platform.</p>
          <p className="inline-flex items-center gap-2 text-white/60">
            <Lock className="w-3.5 h-3.5 text-[#C5A059] shrink-0" aria-hidden="true" />
            Payment processing is disabled (Test Mode only). No real transactions or card data are collected.
          </p>
        </div>
      </div>
    </footer>
  );
}
