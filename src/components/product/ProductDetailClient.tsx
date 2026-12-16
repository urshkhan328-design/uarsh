"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatPrice } from "@/lib/format";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";

export function ProductDetailClient({ slug }: { slug: string }) {
  const { products, isHydrated, addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug),
    [products, slug]
  );

  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");

  const activeVariant = selectedVariant ?? product?.variants?.[0];

  if (!isHydrated) {
    return (
      <div className="luxury-container py-16 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 aspect-[4/5] bg-[#EAE4D7]" />
          <div className="lg:col-span-6 space-y-4">
            <div className="h-4 w-32 bg-[#EAE4D7]" />
            <div className="h-12 w-3/4 bg-[#EAE4D7]" />
            <div className="h-24 w-full bg-[#EAE4D7]" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="luxury-container py-24 text-center space-y-5">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#9C7938]">
          Archive Notice
        </p>
        <h1 className="font-editorial text-4xl">Piece Not Found</h1>
        <p className="text-sm text-[#6E6A63] max-w-md mx-auto">
          This piece may have been archived or removed from the catalog.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em]"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Shop
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, 4);

  return (
    <div className="bg-[#FAF8F4] py-10 lg:py-16">
      <div className="luxury-container space-y-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6E6A63]">
          <Link href="/" className="hover:text-[#0B0B0B]">
            Home
          </Link>
          <span>/</span>
          <Link href={`/categories/${product.category}`} className="hover:text-[#0B0B0B]">
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[#0B0B0B] truncate">{product.name}</span>
        </nav>

        {/* Main Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative aspect-[4/5] bg-[#F1ECE2] border border-black/10 overflow-hidden"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute top-5 left-5 px-3.5 py-1.5 bg-[#0B0B0B] text-[#FAF8F4] text-[10px] uppercase tracking-[0.22em]">
                {product.badge}
              </span>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-2 border-b border-black/10 pb-6">
              <div className="flex items-center justify-between gap-4">
                <Link
                  href={`/categories/${product.category}`}
                  className="text-[11px] uppercase tracking-[0.24em] text-[#9C7938] font-medium hover:underline"
                >
                  {product.categoryLabel} · {product.origin}
                </Link>
                <span className="font-mono text-xs text-[#6E6A63]">SKU {product.sku}</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#0B0B0B] leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-[#6E6A63]">{product.subtitle}</p>

              <div className="flex items-center justify-between pt-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-editorial text-2xl font-semibold text-[#0B0B0B]">
  {product.priceOnRequest
    ? "Price on Request"
    : formatPrice(product.price)}
</span>
                  {product.compareAtPrice && (
                    <span className="text-base text-[#6E6A63] line-through">
                      {formatPrice(product.compareAtPrice)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-sm">
                  <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" aria-hidden="true" />
                  <span className="font-medium">{product.rating.toFixed(1)}</span>
                  <span className="text-[#6E6A63] text-xs">
                    ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#0B0B0B]/85 leading-relaxed">
              {product.description}
            </p>

            {/* Variant selector */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#6E6A63]">
                  Selection:{" "}
                  <span className="text-[#0B0B0B] font-medium">{activeVariant}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={cn(
                        "px-4 py-2.5 text-xs uppercase tracking-[0.14em] border transition-colors",
                        activeVariant === variant
                          ? "bg-[#0B0B0B] text-[#FAF8F4] border-[#0B0B0B]"
                          : "bg-white text-[#0B0B0B] border-black/15 hover:border-[#C5A059]"
                      )}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}
{/* Available Sizes */}
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.18em] text-[#6E6A63]">
                Select Size:{" "}
                <span className="text-[#0B0B0B] font-semibold">
                  {selectedSize || "Choose a size"}
                </span>
              </p>

              <div className="flex gap-3">
                {product.availableSizes?.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "w-12 h-12 border text-sm font-semibold transition-colors",
                      selectedSize === size
                        ? "bg-[#0B0B0B] text-[#C5A059] border-[#0B0B0B]"
                        : "bg-white text-[#0B0B0B] border-black/20 hover:border-[#C5A059]"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>            {/* Quantity & Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#6E6A63]">Quantity</span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 font-medium",
                    product.inStock ? "text-emerald-800" : "text-red-700"
                  )}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  {product.inStock
                    ? `In Atelier Stock (${product.stockCount} available)`
                    : "Currently Out of Stock"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="inline-flex items-center justify-between border border-black/20 bg-white px-2 sm:w-36">
                  <button
  type="button"
  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
  aria-label="Decrease quantity"
  className="p-3 text-[#0B0B0B] hover:text-[#9C7938]"
>
  <Minus className="w-4 h-4" />
</button>
                  <span className="font-mono text-sm font-medium">{quantity}</span>
                  <button
  type="button"
  onClick={() =>
    setQuantity((q) =>
      Math.min(product.stockBySize?.[selectedSize] ?? 30, q + 1)
    )
  }
  aria-label="Increase quantity"
  className="p-3 text-[#0B0B0B] hover:text-[#9C7938]"
>
  <Plus className="w-4 h-4" />
</button>
                </div>

                <a
  onClick={(e) => {
    if (!selectedSize) {
      e.preventDefault();
      alert("Please select a size before placing your order.");
    }
  }}
  href={`https://wa.me/923102277788?text=${encodeURIComponent(
    `Assalam o Alaikum! I want to order this UARSH design.

Design: ${product.name}
SKU: ${product.sku}
Fabric: ${product.materials}
Size: ${selectedSize || "Not selected"}
Quantity: ${quantity}

Please share the price and ordering details.`
  )}`}
  target="_blank"
  rel="noopener noreferrer"
  className="flex-1 py-4 px-6 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors inline-flex items-center justify-center gap-2.5"
>
  Order on WhatsApp
</a>
<button
  type="button"
  onClick={() => {
    if (!selectedSize) {
      alert("Please select a size first.");
      return;
    }
    addToCart(product.id, quantity, selectedSize);
  }}
  className="flex-1 py-4 px-6 bg-[#C5A059] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#D8B979] transition-colors inline-flex items-center justify-center gap-2.5"
>
  <ShoppingBag className="w-4 h-4" />
  Add to Cart
</button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
                  className={cn(
                    "px-5 py-4 border transition-colors inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.18em]",
                    wishlisted
                      ? "bg-[#0B0B0B] text-[#C5A059] border-[#0B0B0B]"
                      : "bg-white text-[#0B0B0B] border-black/20 hover:border-[#0B0B0B]"
                  )}
                >
                  <Heart className={cn("w-4 h-4", wishlisted && "fill-current")} />
                  <span className="sm:hidden lg:inline">
                    {wishlisted ? "Saved" : "Save"}
                  </span>
                </button>
              </div>
            </div>

            {/* Specifications */}
            <div className="border-t border-black/10 pt-6 space-y-3">
              <h2 className="text-xs uppercase tracking-[0.22em] text-[#9C7938] font-semibold">
                Atelier Specifications
              </h2>
              <dl className="divide-y divide-black/8 border border-black/10 bg-white">
              <div className="flex justify-between gap-4 px-4 py-3 text-sm">
  <dt className="text-[#6E6A63]">Available Sizes</dt>
  <dd className="text-right font-medium text-[#0B0B0B]">
    {product.availableSizes?.join(", ") || "Please enquire"}
  </dd>
</div>
                <div className="flex justify-between gap-4 px-4 py-3 text-sm">
                  <dt className="text-[#6E6A63]">Materials</dt>
                  <dd className="text-right font-medium text-[#0B0B0B]">
                    {product.materials}
                  </dd>
                </div>
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between gap-4 px-4 py-3 text-sm"
                  >
                    <dt className="text-[#6E6A63]">{spec.label}</dt>
                    <dd className="text-right font-medium text-[#0B0B0B]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-3 p-4 bg-white border border-black/8">
                <Truck className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] font-semibold">
                    White-Glove Courier
                  </p>
                  <p className="text-xs text-[#6E6A63] mt-0.5">
                    Complimentary insured dispatch in signature packaging.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white border border-black/8">
                <ShieldCheck
                  className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] font-semibold">
                    Test-Mode Guarantee
                  </p>
                  <p className="text-xs text-[#6E6A63] mt-0.5">
                    Demo platform: no real payment is processed at checkout.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Pieces */}
        <section className="pt-12 border-t border-black/10 space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9C7938] mb-1">
                Complementary Selections
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl">
                You May Also Appreciate
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-[0.18em] text-[#0B0B0B] border-b border-black/25 pb-0.5 hover:text-[#9C7938]"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
