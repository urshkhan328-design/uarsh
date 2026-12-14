import type { Metadata } from "next";
import { AdminClient } from "@/components/admin/AdminClient";

export const metadata: Metadata = {
  title: "Admin Atelier Dashboard",
  description: "Manage LuxeCart products, inventory, and test-mode order fulfillment.",
};

export default function AdminPage() {
  return <AdminClient />;
}
