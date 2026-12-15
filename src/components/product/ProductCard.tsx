"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, isHydrated } = useStore();
  const wishlisted = isHydrated && isWishlisted(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex flex-col bg-white border border-black/8 hover:border-[#C5A059]/70 transition-colors duration-300"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1ECE2]">
        <Link href={`/product/${product.slug}`} className="relative block w-full h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between pointer-events-none">
          {product.badge ? (
            <span className="px-2.5 py-1 bg-[#0B0B0B]/90 text-[#FAF8F4] text-[10px] uppercase tracking-[0.2em]">
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            className={cn(
              "pointer-events-auto w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200",
              wishlisted
                ? "bg-[#0B0B0B] text-[#C5A059]"
                : "bg-white/85 text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white"
            )}
          >
            <Heart className={cn("w-4 h-4", wishlisted && "fill-current")} />
          </button>
        </div>

        {!product.priceOnRequest && (
          <div className="absolute inset-x-3.5 bottom-3.5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100 transition-all duration-300">
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product.id, 1, product.variants?.[0], true)}
              className="w-full py-3 bg-[#0B0B0B]/95 text-[#FAF8F4] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#C5A059] hover:text-[#0B0B0B] disabled:opacity-50 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              {product.inStock ? "Quick Add to Bag" : "Out of Stock"}
            </button>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <Link
              href={`/categories/${product.category}`}
              className="text-[10px] uppercase tracking-[0.2em] text-[#9C7938] font-medium hover:underline"
            >
              {product.categoryLabel}
            </Link>
            <span className="inline-flex items-center gap-1 text-xs text-[#6E6A63]">
              <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" aria-hidden="true" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="font-editorial text-xl font-medium text-[#0B0B0B] leading-snug group-hover:text-[#9C7938] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-[#6E6A63] mt-1 line-clamp-1">{product.subtitle}</p>
        </div>

        <div className="pt-2 border-t border-black/6 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-[#0B0B0B]">
              {product.priceOnRequest ? "Price on Request" : formatPrice(product.price)}
            </span>
            {!product.priceOnRequest && product.compareAtPrice && (
              <span className="text-xs text-[#6E6A63] line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {!product.priceOnRequest && (
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product.id, 1, product.variants?.[0], true)}
              className="lg:hidden text-[11px] uppercase tracking-[0.16em] font-medium text-[#0B0B0B] underline underline-offset-4 hover:text-[#9C7938] disabled:opacity-40"
            >
              {product.inStock ? "+ Add" : "Sold Out"}
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}