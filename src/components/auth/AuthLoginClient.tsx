"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, KeyRound, ShieldCheck, User as UserIcon } from "lucide-react";
import { DEMO_ACCOUNTS } from "@/data/users";
import { useStore } from "@/hooks/useStore";
import { loginSchema, type LoginFormValues } from "@/lib/validations";

export function AuthLoginClient() {
  const router = useRouter();
  const { login, loginDemo, user } = useStore();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: LoginFormValues) => {
    setAuthError(null);
    const res = login(values.email, values.password);
    if (!res.ok) {
      setAuthError(res.message);
      return;
    }
    router.push(res.user?.role === "admin" ? "/admin" : "/account");
  };

  const handleDemoLogin = (role: "customer" | "admin") => {
    const loggedIn = loginDemo(role);
    router.push(loggedIn.role === "admin" ? "/admin" : "/account");
  };

  return (
    <div className="py-12 lg:py-20 bg-[#FAF8F4] flex-1">
      <div className="luxury-container max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Standard Login Form */}
          <div className="lg:col-span-6 bg-white border border-black/10 p-8 sm:p-10 space-y-6">
            <div className="space-y-2 border-b border-black/10 pb-5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9C7938]">
                Maison Access
              </p>
              <h1 className="font-editorial text-4xl font-normal">Sign In</h1>
              <p className="text-sm text-[#6E6A63]">
                Access your client curation, order archive, or Atelier management.
              </p>
            </div>

            {user && (
              <div className="p-4 bg-[#F3EFE6] border border-[#C5A059]/40 text-xs flex items-center justify-between gap-3">
                <span>
                  Currently signed in as <strong>{user.name}</strong> ({user.role})
                </span>
                <Link
                  href={user.role === "admin" ? "/admin" : "/account"}
                  className="underline font-semibold text-[#9C7938]"
                >
                  Open Profile
                </Link>
              </div>
            )}

            {authError && (
              <div
                role="alert"
                className="p-3.5 bg-red-50 border border-red-200 text-xs text-red-800"
              >
                {authError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  {...register("email")}
                  placeholder="claire@luxecart.demo"
                  className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                />
                {errors.email && (
                  <p className="text-xs text-red-700 mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs uppercase tracking-[0.16em] text-[#6E6A63] mb-1.5"
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  {...register("password")}
                  placeholder="Enter password"
                  className="w-full px-4 py-3 bg-[#FAF8F4] border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                />
                {errors.password && (
                  <p className="text-xs text-red-700 mt-1">{errors.password.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors inline-flex items-center justify-center gap-2"
              >
                Sign In <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="text-xs text-[#6E6A63] pt-2 border-t border-black/8">
              New to LuxeCart?{" "}
              <Link
                href="/signup"
                className="text-[#0B0B0B] font-semibold underline underline-offset-4 hover:text-[#9C7938]"
              >
                Create a Client Profile
              </Link>
            </p>
          </div>

          {/* Clearly Labeled Demo Accounts */}
          <aside className="lg:col-span-6 bg-[#0B0B0B] text-[#FAF8F4] border border-[#C5A059]/30 p-8 sm:p-10 space-y-6">
            <div className="space-y-2 border-b border-white/12 pb-5">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
                <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                Demo Authentication (Local Session)
              </div>
              <h2 className="font-editorial text-3xl text-white">
                Instant Demo Accounts
              </h2>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                For evaluation, select either clearly labeled demo profile below.
                Authentication runs locally in your browser without a live identity
                server.
              </p>
            </div>

            <div className="space-y-4">
              {DEMO_ACCOUNTS.map((account) => {
                const isAdmin = account.user.role === "admin";
                return (
                  <div
                    key={account.user.id}
                    className="p-5 bg-white/5 border border-white/12 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D8B979] font-semibold">
                        {isAdmin ? (
                          <ShieldCheck className="w-4 h-4" />
                        ) : (
                          <UserIcon className="w-4 h-4" />
                        )}
                        {account.label}
                      </span>
                      <span className="px-2 py-0.5 bg-[#C5A059]/20 text-[#D8B979] text-[10px] uppercase tracking-[0.16em]">
                        {account.user.role}
                      </span>
                    </div>

                    <p className="text-xs text-white/70 leading-relaxed">
                      {account.summary}
                    </p>

                    <div className="text-[11px] font-mono text-white/60 bg-black/40 p-2.5 border border-white/10 space-y-0.5">
                      <div>Email: {account.user.email}</div>
                      <div>Password: {account.demoPassword}</div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDemoLogin(account.user.role)}
                      className="w-full py-3 bg-[#C5A059] text-[#0B0B0B] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D8B979] transition-colors"
                    >
                      Sign In as {isAdmin ? "Demo Admin" : "Demo Customer"}
                    </button>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
