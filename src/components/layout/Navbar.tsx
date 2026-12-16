"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  User as UserIcon,
  X,
} from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { cn } from "@/lib/utils";
import { MobileDrawer } from "./MobileDrawer";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/categories/womens-clothing", label: "Women" },
  { label: "Men", comingSoon: true },
  { label: "Kids", comingSoon: true },
  { label: "Accessories", comingSoon: true },
  { href: "/shop", label: "Shop" },
  { href: "/wishlist", label: "Wishlist" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isHydrated, cartCount, wishlistCount, openCartDrawer, user } = useStore();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setIsSearchOpen(false);
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  };

  return (
    <>
      {/* Subtle luxury announcement bar */}
      <div className="bg-[#0B0B0B] text-[#FAF8F4] text-[11px] tracking-[0.2em] uppercase py-2 px-4 text-center border-b border-white/10">
        <span className="text-[#C5A059] mr-2">Maison Privilege</span>
        Complimentary White-Glove Courier · Use Code{" "}
        <span className="font-mono text-[#C5A059] font-medium">LUXE10</span> ·{" "}
        <span className="hidden sm:inline text-white/60">Test Mode Demo Store</span>
      </div>

      <header className="sticky top-0 z-40 bg-[#FAF8F4]/92 backdrop-blur-md border-b border-black/10">
        <div className="luxury-container h-20 flex items-center justify-between gap-4">
          {/* Left: Mobile Trigger + Desktop Links */}
          <div className="flex items-center gap-4 lg:gap-8">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 text-[#0B0B0B] hover:text-[#9C7938] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => {
  if (link.comingSoon) {
    return (
      <span
        key={link.label}
        title="Coming Soon"
        className="text-xs uppercase tracking-[0.18em] text-[#A8A197] cursor-not-allowed whitespace-nowrap"
      >
        {link.label}
      </span>
    );
  }

  const isActive =
    link.href === "/"
      ? pathname === "/"
      : pathname.startsWith(link.href!);

  return (
    <Link
      key={link.href}
      href={link.href!}
      className={cn(
        "text-xs uppercase tracking-[0.18em] transition-colors relative py-1 whitespace-nowrap",
        isActive
          ? "text-[#0B0B0B] font-semibold"
          : "text-[#6E6A63] hover:text-[#0B0B0B]"
      )}
    >
      {link.label}
      {isActive && (
        <motion.span
          layoutId="nav-underline"
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C5A059]"
        />
      )}
    </Link>
  );
})}
              <Link
                href="/admin"
                className={cn(
                  "text-xs uppercase tracking-[0.18em] transition-colors relative py-1 inline-flex items-center gap-1.5",
                  pathname.startsWith("/admin")
                    ? "text-[#0B0B0B] font-semibold"
                    : "text-[#6E6A63] hover:text-[#0B0B0B]"
                )}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                Admin
                {pathname.startsWith("/admin") && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C5A059]"
                  />
                )}
              </Link>
            </nav>
          </div>

          {/* Center: Wordmark */}
<Link
  href="/"
  className="font-editorial text-2xl sm:text-3xl tracking-[0.22em] font-semibold text-[#0B0B0B] uppercase shrink-0"
>
  UAR<span className="text-[#C5A059]">SH</span>
</Link>
          {/* Right: Actions */}
          <div className="flex items-center gap-1 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen((prev) => !prev)}
              aria-label="Toggle product search"
              aria-expanded={isSearchOpen}
              className="p-2 text-[#0B0B0B] hover:text-[#9C7938] transition-colors"
            >
              {isSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${isHydrated ? wishlistCount : 0} items)`}
              className="relative p-2 text-[#0B0B0B] hover:text-[#9C7938] transition-colors"
            >
              <Heart className="w-5 h-5" />
              {isHydrated && wishlistCount > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 bg-[#0B0B0B] text-[#FAF8F4] text-[10px] font-medium rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href={user ? "/account" : "/login"}
              aria-label={user ? `Account (${user.name})` : "Sign in"}
              className="hidden sm:inline-flex items-center gap-1.5 p-2 text-[#0B0B0B] hover:text-[#9C7938] transition-colors"
            >
              <UserIcon className="w-5 h-5" />
              <span className="hidden xl:inline text-xs uppercase tracking-[0.14em]">
                {isHydrated && user ? user.name.split(" ")[0] : "Sign In"}
              </span>
            </Link>

            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Open shopping bag (${isHydrated ? cartCount : 0} items)`}
              className="relative inline-flex items-center gap-2 pl-2 pr-1 py-2 text-[#0B0B0B] hover:text-[#9C7938] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="min-w-[20px] h-5 px-1.5 bg-[#C5A059] text-[#0B0B0B] text-[11px] font-semibold rounded-full flex items-center justify-center">
                {isHydrated ? cartCount : 0}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-black/10 bg-white"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="luxury-container py-4 flex items-center gap-3"
              >
                <Search className="w-4 h-4 text-[#6E6A63] shrink-0" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search cashmere, chronometers, calfskin totes, parfum..."
                  autoFocus
                  aria-label="Search luxury catalog"
                  className="flex-1 bg-transparent text-sm text-[#0B0B0B] placeholder:text-[#6E6A63]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.18em] hover:bg-[#9C7938] transition-colors"
                >
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
