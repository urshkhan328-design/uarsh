"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="luxury-container py-24 text-center space-y-5 flex-1 flex flex-col items-center justify-center">
      <p className="text-[11px] uppercase tracking-[0.28em] text-[#9C7938]">
        Unexpected Interruption
      </p>
      <h1 className="font-editorial text-4xl sm:text-5xl font-normal">
        Something Went Awry
      </h1>
      <p className="text-sm text-[#6E6A63] max-w-md">
        We encountered an unexpected rendering issue. You may retry or return to
        the LuxeCart homepage.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em]"
        >
          <RotateCcw className="w-4 h-4" /> Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-3 border border-black/20 bg-white text-xs uppercase tracking-[0.2em]"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
