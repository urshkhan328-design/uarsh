"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatPrice } from "@/lib/format";

export function WishlistClient() {
  const {
    isHydrated,
    wishlist,
    products,
    addToCart,
    removeFromWishlist,
    clearWishlist,
  } = useStore();

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  if (!isHydrated) {
    return (
      <div className="luxury-container py-16 animate-pulse space-y-6">
        <div className="h-10 w-64 bg-[#EAE4D7]" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[4/5] bg-[#EAE4D7]" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-16 bg-[#FAF8F4] flex-1">
      <div className="luxury-container space-y-10">
        <div className="border-b border-black/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9C7938] mb-1">
              Private Curation
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal">
              Saved Wishlist ({savedProducts.length})
            </h1>
          </div>

          {savedProducts.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="text-xs uppercase tracking-[0.18em] text-[#6E6A63] hover:text-red-700 transition-colors self-start sm:self-auto"
            >
              Clear All Saved
            </button>
          )}
        </div>

        {savedProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-black/10 py-20 px-6 text-center space-y-5"
          >
            <div className="w-16 h-16 rounded-full bg-[#F1ECE2] text-[#9C7938] mx-auto flex items-center justify-center">
              <Heart className="w-7 h-7" />
            </div>
            <h2 className="font-editorial text-3xl text-[#0B0B0B]">
              No Saved Creations Yet
            </h2>
            <p className="text-sm text-[#6E6A63] max-w-md mx-auto">
              Tap the heart icon on any piece across our ateliers to keep your
              personal selection saved locally in your browser.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors"
            >
              Browse Collections <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedProducts.map((product, index) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="bg-white border border-black/10 flex flex-col"
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="relative aspect-[4/5] bg-[#F1ECE2] overflow-hidden"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#9C7938]">
                      {product.categoryLabel}
                    </p>
                    <Link
                      href={`/product/${product.slug}`}
                      className="font-editorial text-xl text-[#0B0B0B] hover:text-[#9C7938] transition-colors line-clamp-1 mt-0.5 block"
                    >
                      {product.name}
                    </Link>
                    <p className="text-sm font-semibold mt-2">
                      {formatPrice(product.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-black/8">
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => {
                        addToCart(product.id, 1, product.variants?.[0], true);
                      }}
                      className="flex-1 py-2.5 px-3 bg-[#0B0B0B] text-[#FAF8F4] text-[11px] uppercase tracking-[0.16em] hover:bg-[#C5A059] hover:text-[#0B0B0B] disabled:opacity-40 transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      {product.inStock ? "Add to Bag" : "Out of Stock"}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="p-2.5 border border-black/15 text-[#6E6A63] hover:text-red-700 hover:border-red-700/40 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
