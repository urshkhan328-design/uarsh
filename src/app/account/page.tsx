import type { Metadata } from "next";
import { AccountClient } from "@/components/account/AccountClient";

export const metadata: Metadata = {
  title: "Customer Account",
  description: "Manage your LuxeCart profile, saved address, and test-mode order archive.",
};

export default function AccountPage() {
  return <AccountClient />;
}
