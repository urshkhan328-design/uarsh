import type { Metadata } from "next";
import { HomeClient } from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "LuxeCart — Haute Couture, Horology & Curated Luxury",
  description:
    "Explore LuxeCart's curated collections across luxury fashion, Swiss watches, leather bags, fine accessories, home decor, and haute parfumerie.",
};

export default function HomePage() {
  return <HomeClient />;
}
