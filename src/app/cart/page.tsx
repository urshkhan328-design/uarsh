import type { Metadata } from "next";
import { CartClient } from "@/components/cart/CartClient";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description: "Review your curated LuxeCart pieces, apply privilege codes, and proceed to test-mode checkout.",
};

export default function CartPage() {
  return <CartClient />;
}
