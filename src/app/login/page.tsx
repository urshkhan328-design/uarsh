import type { Metadata } from "next";
import { AuthLoginClient } from "@/components/auth/AuthLoginClient";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your LuxeCart client profile or explore with clearly labeled demo accounts.",
};

export default function LoginPage() {
  return <AuthLoginClient />;
}
