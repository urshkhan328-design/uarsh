import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderConfirmationClient } from "@/components/checkout/OrderConfirmationClient";

export const metadata: Metadata = {
  title: "Order Confirmation (Test Mode)",
  description: "Summary of your LuxeCart test-mode demo order reservation.",
};

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="luxury-container py-16 animate-pulse space-y-6">
          <div className="h-12 w-72 bg-[#EAE4D7]" />
          <div className="h-80 w-full bg-[#EAE4D7]" />
        </div>
      }
    >
      <OrderConfirmationClient />
    </Suspense>
  );
}
