import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "@/components/shop/ShopClient";
import { PageHeaderSkeleton, ProductCardSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = {
  title: "Shop All Luxury Collections",
  description:
    "Browse and filter LuxeCart's complete catalog across fashion, Swiss watches, bags, accessories, home decor, and beauty.",
};

function ShopFallback() {
  return (
    <div className="py-12 lg:py-16 luxury-container space-y-10">
      <PageHeaderSkeleton />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopClient />
    </Suspense>
  );
}
