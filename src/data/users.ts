import type { User } from "@/types";

export interface DemoAccountCredential {
  user: User;
  demoPassword: string;
  label: string;
  summary: string;
}

export const DEMO_ACCOUNTS: DemoAccountCredential[] = [
  {
    label: "Demo Customer Account",
    summary: "Browse order history, saved shipping address, and test-mode checkout.",
    demoPassword: "LuxeUser2026!",
    user: {
      id: "usr_demo_customer",
      name: "Claire Beaumont",
      email: "claire@luxecart.demo",
      role: "customer",
      tier: "Private Client",
      isDemo: true,
      phone: "+1 (212) 555-0148",
      defaultAddress: {
        street: "742 Madison Avenue, Suite 14B",
        city: "New York",
        state: "NY",
        postalCode: "10065",
        country: "United States",
      },
      createdAt: "2026-01-15T10:30:00.000Z",
    },
  },
  {
    label: "Demo Admin Account",
    summary: "Access the Admin Dashboard to manage products, inventory, and orders.",
    demoPassword: "LuxeAdmin2026!",
    user: {
      id: "usr_demo_admin",
      name: "Julian Vance",
      email: "admin@luxecart.demo",
      role: "admin",
      tier: "Atelier Director",
      isDemo: true,
      phone: "+1 (212) 555-0192",
      defaultAddress: {
        street: "18 Place Vendôme",
        city: "New York",
        state: "NY",
        postalCode: "10012",
        country: "United States",
      },
      createdAt: "2025-11-01T09:00:00.000Z",
    },
  },
];
