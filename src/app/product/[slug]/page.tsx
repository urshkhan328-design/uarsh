import type { Metadata } from "next";
import { INITIAL_PRODUCTS } from "@/data/products";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export function generateStaticParams() {
  return INITIAL_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = INITIAL_PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return {
      title: "Curated Piece",
      description: "Explore handcrafted luxury creations at LuxeCart.",
    };
  }
  return {
    title: product.name,
    description: `${product.subtitle}. ${product.description.slice(0, 140)}`,
  };
}

export const instant = false;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailClient slug={slug} />;
}
