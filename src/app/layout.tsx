import type { Metadata } from "next";
import { Cormorant_Garamond, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { ToastContainer } from "@/components/ui/ToastContainer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "LuxeCart — Haute Couture, Horology & Curated Luxury",
    template: "%s | LuxeCart",
  },
  description:
    "Discover LuxeCart: curated luxury fashion, Swiss timepieces, handcrafted leather goods, architectural home objects, and haute parfumerie.",
  keywords: [
    "luxury e-commerce",
    "haute couture",
    "Swiss watches",
    "calfskin leather bags",
    "atelier home decor",
    "extrait de parfum",
  ],
  openGraph: {
    title: "LuxeCart — Haute Couture, Horology & Curated Luxury",
    description:
      "Curated craftsmanship across Fashion, Watches, Accessories, Bags, Home Decor, and Beauty.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F4] text-[#0B0B0B]">
        <StoreProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
          <CartDrawer />
          <ToastContainer />
        </StoreProvider>
      </body>
    </html>
  );
}
