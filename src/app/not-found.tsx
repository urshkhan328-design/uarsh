import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="luxury-container py-28 text-center space-y-5 flex-1 flex flex-col items-center justify-center">
      <p className="text-[11px] uppercase tracking-[0.28em] text-[#9C7938]">
        Error 404
      </p>
      <h1 className="font-editorial text-5xl sm:text-6xl font-normal">
        Salon Page Not Found
      </h1>
      <p className="text-sm text-[#6E6A63] max-w-md">
        The requested collection or piece could not be located in the LuxeCart
        archive.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Return to Maison Home
      </Link>
    </div>
  );
}
