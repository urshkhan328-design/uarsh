import type { Metadata } from "next";
import { WishlistClient } from "@/components/cart/WishlistClient";

export const metadata: Metadata = {
  title: "Saved Wishlist",
  description: "View and manage your saved luxury creations in LuxeCart.",
};

export default function WishlistPage() {
  return <WishlistClient />;
}
