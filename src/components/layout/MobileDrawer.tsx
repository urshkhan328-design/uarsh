"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Heart,
  Search,
  ShieldCheck,
  ShoppingBag,
  User as UserIcon,
  X,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useStore } from "@/hooks/useStore";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const router = useRouter();
  const { user, cartCount, wishlistCount, openCartDrawer } = useStore();
  const [query, setQuery] = useState("");

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    onClose();
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/shop");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 left-0 w-[86%] max-w-sm bg-[#FAF8F4] text-[#0B0B0B] shadow-2xl flex flex-col border-r border-black/10"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
              <span className="font-editorial text-xl tracking-[0.22em] font-semibold uppercase">
                Luxe<span className="text-[#C5A059]">Cart</span>
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="p-1.5 text-[#0B0B0B] hover:text-[#9C7938]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="flex items-center border border-black/15 bg-white px-3 py-2.5">
                <Search className="w-4 h-4 text-[#6E6A63] mr-2.5" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search pieces..."
                  aria-label="Search pieces"
                  className="flex-1 text-sm bg-transparent focus:outline-none"
                />
              </form>

              {/* Primary Links */}
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E6A63] mb-3">
                  Explore
                </p>
                {[
                  { href: "/", label: "Home" },
                  { href: "/shop", label: "All Collections" },
                  { href: "/categories", label: "Categories Directory" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-2.5 text-base font-editorial tracking-wide border-b border-black/8 hover:text-[#9C7938]"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-[#6E6A63]" />
                  </Link>
                ))}
              </div>

              {/* Categories */}
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E6A63] mb-3">
                  Departments
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      onClick={onClose}
                      className="px-3 py-2 bg-white border border-black/8 text-xs uppercase tracking-[0.14em] hover:border-[#C5A059] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Client & Admin Links */}
              <div className="space-y-2.5 pt-2 border-t border-black/10">
                <Link
                  href="/wishlist"
                  onClick={onClose}
                  className="flex items-center justify-between py-2 text-sm"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Heart className="w-4 h-4 text-[#C5A059]" /> Wishlist
                  </span>
                  <span className="text-xs font-mono text-[#6E6A63]">{wishlistCount}</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openCartDrawer();
                  }}
                  className="w-full flex items-center justify-between py-2 text-sm text-left"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ShoppingBag className="w-4 h-4 text-[#C5A059]" /> Shopping Bag
                  </span>
                  <span className="text-xs font-mono text-[#6E6A63]">{cartCount}</span>
                </button>

                <Link
                  href={user ? "/account" : "/login"}
                  onClick={onClose}
                  className="flex items-center justify-between py-2 text-sm"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <UserIcon className="w-4 h-4 text-[#C5A059]" />
                    {user ? `${user.name} (Account)` : "Sign In / Register"}
                  </span>
                </Link>

                <Link
                  href="/admin"
                  onClick={onClose}
                  className="flex items-center justify-between py-2 text-sm"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#C5A059]" /> Admin Atelier
                  </span>
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
