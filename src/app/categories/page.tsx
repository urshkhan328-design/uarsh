import type { Metadata } from "next";
import { CategoriesClient } from "@/components/shop/CategoriesClient";

export const metadata: Metadata = {
  title: "Luxury Categories",
  description:
    "Explore LuxeCart departments: Fashion, Watches, Accessories, Bags, Home Decor, and Beauty.",
};

export default function CategoriesPage() {
  return <CategoriesClient />;
}
