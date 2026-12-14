import type { Metadata } from "next";
import { AuthSignupClient } from "@/components/auth/AuthSignupClient";

export const metadata: Metadata = {
  title: "Create Client Account",
  description: "Register a LuxeCart client profile for saved preferences and demo order tracking.",
};

export default function SignupPage() {
  return <AuthSignupClient />;
}
