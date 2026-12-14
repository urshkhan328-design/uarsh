"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Info } from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { signupSchema, type SignupFormValues } from "@/lib/validations";

export function AuthSignupClient() {
  const router = useRouter();
  const { signup } = useStore();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: SignupFormValues) => {
    setErrorMsg(null);
    const res = signup(values.name, values.email, values.password);
    if (!res.ok) {
      setErrorMsg(res.message);
      return;
    }
    router.push("/account");
  };

  return (
    <div className="py-12 lg:py-20 bg-[#FAF8F4] flex-1">
      <div className="luxury-container max-w-xl">
        <div className="bg-white border border-black/10 p-8 sm:p-10 space-y-6">
          <div className="space-y-2 border-b border-black/10 pb-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9C7938]">
              Private Membership
            </p>
            <h1 className="font-editorial text-4xl font-normal">
              Create Client Profile
            </h1>
            <p className="text-sm text-[#6E6A63]">
              Register a local demo profile to track test-mode reservations and
              saved preferences.
            </p>
          </div>

          <div className="p-3.5 bg-[#F3EFE6] border border-[#C5A059]/40 flex items-start gap-2.5 text-xs text-[#0B0B0B]/80">
            <Info className="w-4 h-4 text-[#9C7938] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Demo registration stores your profile locally in browser storage for
              this session only.
            </span>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 bg-red-50 border border-red-200 text-xs text-red-800"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="signup-name"
                className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5"
              >
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                {...register("name")}
                placeholder="Camille Moreau"
                className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
              />
              {errors.name && (
                <p className="text-xs text-red-700 mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="signup-email"
                type="email"
                {...register("email")}
                placeholder="camille@example.com"
                className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
              />
              {errors.email && (
                <p className="text-xs text-red-700 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5"
              >
                Password (8+ characters)
              </label>
              <input
                id="signup-password"
                type="password"
                {...register("password")}
                placeholder="Create a password"
                className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
              />
              {errors.password && (
                <p className="text-xs text-red-700 mt-1">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-confirm"
                className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5"
              >
                Confirm Password
              </label>
              <input
                id="signup-confirm"
                type="password"
                {...register("confirmPassword")}
                placeholder="Repeat password"
                className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
              />
              {errors.confirmPassword && (
                <p className="text-xs text-red-700 mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors inline-flex items-center justify-center gap-2"
            >
              Create Account <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-xs text-[#6E6A63] pt-2 border-t border-black/8">
            Already registered or prefer a Demo Account?{" "}
            <Link
              href="/login"
              className="text-[#0B0B0B] font-semibold underline underline-offset-4 hover:text-[#9C7938]"
            >
              Sign In Here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
