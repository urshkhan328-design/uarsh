"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Globe, ShieldCheck, Sparkles } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useStore } from "@/hooks/useStore";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";

export function HomeClient() {
  const { products, isHydrated } = useStore();

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const displayFeatured =
    featuredProducts.length >= 4 ? featuredProducts : products.slice(0, 4);

  const newArrivals = products.slice(0, 74);

  return (
    <div className="flex flex-col">
      {/* 1. Large Editorial Hero Banner */}
      <section className="relative bg-[#0B0B0B] text-[#FAF8F4] overflow-hidden">
  <div className="grid lg:grid-cols-2 min-h-[600px] lg:min-h-[650px]">

    {/* LEFT CONTENT */}
    <div className="relative flex items-center order-1">
      <div className="luxury-container relative z-10 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-2xl space-y-7"
        >
          <div className="inline-flex items-center gap-2.5 border border-[#C5A059]/50 bg-[#0B0B0B] px-4 py-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#D8B979]">
              UARSH · Women's Fashion Collection
            </span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-5xl lg:text-5xl xl:text-5xl font-normal leading-[1.08] tracking-tight text-white">
  <span className="block">UARSH —</span>
  <span className="block lg:whitespace-nowrap">
    <span className="italic text-[#D8B979]">Elegance</span>
    {" "}in Every Stitch.
  </span>
</h1>

          <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-lg font-light">
            Discover timeless women's clothing, beautifully crafted designs,
            elegant details, and refined fabrics from the UARSH collection.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-3">
            <Link
              href="/shop"
              className="px-7 sm:px-8 py-4 bg-[#C5A059] text-[#0B0B0B] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D8B979] transition-colors inline-flex items-center gap-2.5"
            >
              Explore UARSH Collection
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/categories"
              className="px-8 py-4 border border-white/30 text-white text-xs uppercase tracking-[0.22em] hover:border-[#C5A059] hover:text-[#D8B979] transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </motion.div>
      </div>
    </div>

    {/* RIGHT IMAGE */}
    <div
  className="relative order-2 min-h-[380px] lg:min-h-full overflow-hidden"
  style={{ position: "relative" }}
>
      <Image
        src="/images/uarsh-001.jpg"
        alt="UARSH Women's Fashion Collection"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/30 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-[#0B0B0B]/15" />

      <div className="absolute bottom-7 right-7 border border-white/30 bg-black/30 backdrop-blur-sm px-5 py-3">
        <span className="text-[10px] tracking-[0.25em] uppercase text-[#D8B979]">
          UARSH · Timeless Elegance
        </span>
      </div>
    </div>

  </div>
</section>
      {/* 2. Pillars of the Maison */}
      <section className="bg-white border-b border-black/8">
        <div className="luxury-container py-8 grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-black/8">
          <div className="flex items-center gap-4 pt-2 md:pt-0">
            <Globe className="w-5 h-5 text-[#C5A059] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-[0.18em] font-semibold">
                Premium Delivery Service
              </p>
              <p className="text-xs text-[#6E6A63] mt-0.5">
                Premium fashion delivered to your doorstep.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
            <Award className="w-5 h-5 text-[#C5A059] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-[0.18em] font-semibold">
                Premium Quality & Craftsmanship
              </p>
              <p className="text-xs text-[#6E6A63] mt-0.5">
                Carefully selected styles with premium quality.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
            <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-[0.18em] font-semibold">
                Secure Shopping Experience
              </p>
              <p className="text-xs text-[#6E6A63] mt-0.5">
                Shop with confidence and enjoy a seamless experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Curated Departments */}
      <section className="py-16 lg:py-24 bg-[#FAF8F4]">
        <div className="luxury-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9C7938] mb-2">
                Discover Our Collections
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-normal">
                The UARSH Collection
              </h2>
            </div>
            <Link
              href="/categories"
              className="text-xs uppercase tracking-[0.2em] text-[#0B0B0B] hover:text-[#9C7938] inline-flex items-center gap-2 border-b border-black/25 pb-1 self-start sm:self-auto"
            >
              Explore All Collections <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((category, idx) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <Link
                  href={`/categories/${category.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden bg-[#161616] border border-black/10"
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/88 via-[#0B0B0B]/30 to-transparent" />
                  <div className="absolute inset-x-6 bottom-6 text-white">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#D8B979] mb-1">
                      {category.tagline}
                    </p>
                    <div className="flex items-center justify-between">
                      <h3 className="font-editorial text-3xl font-normal">
                        {category.name}
                      </h3>
                      <span className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#C5A059] group-hover:border-[#C5A059] group-hover:text-[#0B0B0B] transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Bestsellers */}
      <section className="py-16 lg:py-24 bg-[#F3EFE6] border-y border-black/8">
        <div className="luxury-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9C7938] mb-2">
                UARSH Exclusive Selection
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-normal">
                Featured Fashion
              </h2>
            </div>
            <Link
              href="/shop?sort=featured"
              className="text-xs uppercase tracking-[0.2em] text-[#0B0B0B] hover:text-[#9C7938] inline-flex items-center gap-2 border-b border-black/25 pb-1 self-start sm:self-auto"
            >
              Explore All Products <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {!isHydrated
              ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : displayFeatured.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
          </div>
        </div>
      </section>

      {/* 5. Editorial Craftsmanship Split Banner */}
      <section className="bg-[#0B0B0B] text-[#FAF8F4]">
        <div className="luxury-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 relative aspect-[16/10] overflow-hidden border border-white/10"
          >
            <Image
              src="/images/uarsh-002.jpg"
              alt="UARSH Women's Fashion Collection"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-contain scale-[1.25]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A059]">
              The UARSH Difference
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal leading-tight text-white">
              Elegance Designed for Every Woman.
            </h2>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed font-light">
              UARSH brings together timeless elegance, contemporary fashion, and
beautifully designed women's clothing. Discover styles that celebrate
confidence, grace, and individuality.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-3 border-t border-white/12">
              <div>
                <p className="font-editorial text-3xl text-[#C5A059]">14+</p>
                <p className="text-xs uppercase tracking-[0.16em] text-white/60 mt-1">
                  Exclusive Designs
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl text-[#C5A059]">5</p>
                <p className="text-xs uppercase tracking-[0.16em] text-white/60 mt-1">
                  Fashion Collections
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#C5A059] text-[#C5A059] text-xs uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors"
              >
                Explore UARSH <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Complete Curated Edit Preview */}
      <section className="py-16 lg:py-24 bg-[#FAF8F4]">
        <div className="luxury-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9C7938] mb-2">
                Discover What's New
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-normal">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-[0.2em] text-[#0B0B0B] hover:text-[#9C7938] inline-flex items-center gap-2 border-b border-black/25 pb-1 self-start sm:self-auto"
            >
              View All Products <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {!isHydrated
              ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : newArrivals.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
          </div>
        </div>
      </section>
    </div>
  );
}
