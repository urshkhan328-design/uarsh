"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useDebounce } from "@/hooks/useDebounce";
import { useStore } from "@/hooks/useStore";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "newest";

interface ShopClientProps {
  lockedCategory?: CategorySlug;
  heading?: string;
  subheading?: string;
}

export function ShopClient({
  lockedCategory,
  heading = "The Complete Collection",
  subheading = "Filter across six ateliers by craft, price, and client rating.",
}: ShopClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { products, isHydrated } = useStore();

  const urlQuery = searchParams.get("q") ?? "";
  const initialSort = (searchParams.get("sort") as SortOption) ?? "featured";
  const initialCat =
    lockedCategory ?? (searchParams.get("category") as CategorySlug | "all") ?? "all";

  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(initialCat);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [inStockOnly, setInStockOnly] = useState(false);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setSearchTerm(urlQuery);
  }

  const activeCategory = lockedCategory ?? selectedCategory;
  const debouncedSearch = useDebounce(searchTerm, 180);

  const filteredProducts = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();

    const matches = products.filter((product) => {
      if (activeCategory !== "all" && product.category !== activeCategory) {
        return false;
      }
      if (product.price > maxPrice) {
        return false;
      }
      if (inStockOnly && !product.inStock) {
        return false;
      }
      if (q) {
        const haystack = `${product.name} ${product.subtitle} ${product.description} ${product.categoryLabel} ${product.materials} ${product.origin}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...matches];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "newest":
        sorted.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "featured":
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
        break;
    }

    return sorted;
  }, [products, activeCategory, maxPrice, inStockOnly, debouncedSearch, sortBy]);

  const resetFilters = () => {
    setSearchTerm("");
    if (!lockedCategory) setSelectedCategory("all");
    setSortBy("featured");
    setMaxPrice(10000);
    setInStockOnly(false);
    if (!lockedCategory) {
      router.replace("/shop");
    }
  };

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    (!lockedCategory && selectedCategory !== "all") ||
    maxPrice < 10000 ||
    inStockOnly ||
    sortBy !== "featured";

  return (
    <div className="py-12 lg:py-16 bg-[#FAF8F4] flex-1">
      <div className="luxury-container space-y-10">
        {/* Header */}
        <div className="border-b border-black/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9C7938]">
              LuxeCart Curated Archive
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#0B0B0B]">
              {heading}
            </h1>
            <p className="text-sm text-[#6E6A63] max-w-2xl">{subheading}</p>
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#6E6A63]">
            Showing{" "}
            <span className="font-mono text-[#0B0B0B] font-semibold">
              {isHydrated ? filteredProducts.length : "..."}
            </span>{" "}
            {filteredProducts.length === 1 ? "piece" : "pieces"}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white border border-black/10 p-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search */}
            <div className="md:col-span-5 relative">
              <Search
                className="w-4 h-4 text-[#6E6A63] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by piece, material, origin..."
                aria-label="Search products"
                className="w-full pl-10 pr-9 py-2.5 bg-[#FAF8F4] border border-black/12 text-sm focus:outline-none focus:border-[#C5A059]"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6A63] hover:text-[#0B0B0B]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Price Ceiling */}
            <div className="md:col-span-4 flex items-center gap-3 px-3 py-2 bg-[#FAF8F4] border border-black/12">
              <SlidersHorizontal className="w-4 h-4 text-[#9C7938] shrink-0" aria-hidden="true" />
              <div className="flex-1">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#6E6A63]">
                  <span>Max Price</span>
                  <span className="font-mono text-[#0B0B0B] font-medium">
                    {maxPrice >= 10000 ? "No Limit" : `$${maxPrice.toLocaleString()}`}
                  </span>
                </div>
                <input
                  type="range"
                  min={250}
                  max={10000}
                  step={250}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  aria-label="Maximum price filter"
                  className="w-full accent-[#C5A059] mt-1 cursor-pointer"
                />
              </div>
            </div>

            {/* Sort */}
            <div className="md:col-span-3">
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full px-3.5 py-2.5 bg-[#FAF8F4] border border-black/12 text-xs uppercase tracking-[0.14em] text-[#0B0B0B] focus:outline-none focus:border-[#C5A059]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          {/* Category Pills & Stock Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-black/8">
            {!lockedCategory ? (
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={cn(
                    "px-4 py-1.5 text-xs uppercase tracking-[0.16em] border transition-colors",
                    selectedCategory === "all"
                      ? "bg-[#0B0B0B] text-[#FAF8F4] border-[#0B0B0B]"
                      : "bg-white text-[#6E6A63] border-black/12 hover:border-[#0B0B0B] hover:text-[#0B0B0B]"
                  )}
                >
                  All
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={cn(
                      "px-4 py-1.5 text-xs uppercase tracking-[0.16em] border transition-colors",
                      selectedCategory === cat.slug
                        ? "bg-[#0B0B0B] text-[#FAF8F4] border-[#0B0B0B]"
                        : "bg-white text-[#6E6A63] border-black/12 hover:border-[#0B0B0B] hover:text-[#0B0B0B]"
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-xs uppercase tracking-[0.18em] text-[#9C7938]">
                Department: {CATEGORIES.find((c) => c.slug === lockedCategory)?.name}
              </div>
            )}

            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#6E6A63] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="accent-[#0B0B0B] w-3.5 h-3.5"
                />
                In Stock Only
              </label>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#9C7938] hover:text-[#0B0B0B] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {!isHydrated ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white border border-black/10 py-20 px-6 text-center space-y-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9C7938]">
              No Matching Pieces
            </p>
            <h2 className="font-editorial text-3xl text-[#0B0B0B]">
              Refine Your Selection
            </h2>
            <p className="text-sm text-[#6E6A63] max-w-md mx-auto">
              No items in the catalog matched your current search or price criteria.
              Reset filters to inspect the complete atelier collection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.18em] hover:bg-[#9C7938] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
