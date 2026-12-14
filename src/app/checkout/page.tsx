import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Atelier Checkout (Test Mode)",
  description:
    "Validated shipping checkout operating in Test Mode with payment processing disabled.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
