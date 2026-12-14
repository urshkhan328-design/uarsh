"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useStore } from "@/hooks/useStore";
import { formatPrice } from "@/lib/format";

export function CategoriesClient() {
  const { products, isHydrated } = useStore();

  return (
    <div className="py-12 lg:py-16 bg-[#FAF8F4] flex-1">
      <div className="luxury-container space-y-12">
        <div className="border-b border-black/10 pb-8 space-y-2 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#9C7938]">
            The Maison Directory
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#0B0B0B]">
            Curated Departments
          </h1>
          <p className="text-sm text-[#6E6A63] leading-relaxed">
            Six specialized disciplines uniting European and Japanese craftsmanship.
            Select a department to explore its numbered editions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CATEGORIES.map((category, index) => {
            const catProducts = products.filter((p) => p.category === category.slug);
            const minPrice =
              catProducts.length > 0
                ? Math.min(...catProducts.map((p) => p.price))
                : 0;

            return (
              <motion.article
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group bg-white border border-black/10 hover:border-[#C5A059] transition-colors grid grid-cols-1 sm:grid-cols-12 overflow-hidden"
              >
                <Link
                  href={`/categories/${category.slug}`}
                  className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-[260px] bg-[#161616] overflow-hidden"
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#9C7938]">
                      <span>{category.tagline}</span>
                      <span className="font-mono text-[#6E6A63]">
                        {isHydrated ? `${catProducts.length} pieces` : "—"}
                      </span>
                    </div>
                    <Link href={`/categories/${category.slug}`}>
                      <h2 className="font-editorial text-3xl text-[#0B0B0B] group-hover:text-[#9C7938] transition-colors">
                        {category.name}
                      </h2>
                    </Link>
                    <p className="text-sm text-[#6E6A63] leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/8 flex items-center justify-between">
                    <span className="text-xs text-[#6E6A63]">
                      {isHydrated && minPrice > 0
                        ? `From ${formatPrice(minPrice)}`
                        : "Curated Selection"}
                    </span>
                    <Link
                      href={`/categories/${category.slug}`}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#0B0B0B] hover:text-[#9C7938]"
                    >
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
