import type { Category } from "@/types";

export const CATEGORIES: Category[] = [
  {
    slug: "womens-clothing",
    name: "Women's Clothing",
    tagline: "Grace, Glamour & Sophistication",
    description:
      "Explore elegant women's dresses, luxury pret, designer outfits, premium fabrics, and exclusive fashion collections.",
    image: "/images/uarsh-001.jpg",
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.slug, cat])
) as Record<Category["slug"], Category>;