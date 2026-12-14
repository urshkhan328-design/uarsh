import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { ShopClient } from "@/components/shop/ShopClient";
import { PageHeaderSkeleton, ProductCardSkeleton } from "@/components/ui/Skeleton";
import type { CategorySlug } from "@/types";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORY_MAP[slug as CategorySlug];
  if (!category) {
    return { title: "Category Not Found" };
  }
  return {
    title: `${category.name} — ${category.tagline}`,
    description: category.description,
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = CATEGORY_MAP[slug as CategorySlug];
  if (!category) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="py-12 lg:py-16 luxury-container space-y-10">
          <PageHeaderSkeleton />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      }
    >
      <ShopClient
        lockedCategory={category.slug}
        heading={category.name}
        subheading={category.description}
      />
    </Suspense>
  );
}
