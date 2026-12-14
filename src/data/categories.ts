import type { Category } from "@/types";

export const CATEGORIES: Category[] = [
  {
    slug: "mens-clothing",
    name: "Men's Clothing",
    tagline: "Timeless Elegance & Modern Tailoring",
    description:
      "Discover premium men's fashion, elegant suits, luxury shirts, sophisticated trousers, and timeless wardrobe essentials.",
    image: "/images/products/mens-clothing.jpg",
  },
  {
    slug: "womens-clothing",
    name: "Women's Clothing",
    tagline: "Grace, Glamour & Sophistication",
    description:
      "Explore elegant women's dresses, luxury pret, designer outfits, premium fabrics, and exclusive fashion collections.",
    image: "/images/products/womens-clothing.jpg",
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.slug, cat])
) as Record<Category["slug"], Category>;