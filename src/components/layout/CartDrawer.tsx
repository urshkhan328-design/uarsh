"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const {
    isCartDrawerOpen,
    closeCartDrawer,
    cart,
    products,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  const resolvedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag Drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCartDrawer}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#FAF8F4] text-[#0B0B0B] shadow-2xl flex flex-col border-l border-black/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/10 bg-white">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9C7938]">
                  UARSH COLLECTION
                </p>
                <h2 className="font-editorial text-2xl font-semibold tracking-wide">
                  Shopping Bag ({resolvedItems.reduce((a, b) => a + b.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCartDrawer}
                aria-label="Close shopping bag"
                className="p-2 text-[#6E6A63] hover:text-[#0B0B0B] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {resolvedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#F1ECE2] flex items-center justify-center text-[#9C7938]">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h3 className="font-editorial text-2xl">Your bag is currently empty</h3>
                  <p className="text-sm text-[#6E6A63] max-w-xs">
                    Explore our curated collections across haute couture, Swiss horology, and leather goods.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCartDrawer}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.18em] hover:bg-[#9C7938] transition-colors"
                  >
                    Explore the Catalog <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-black/10">
                  {resolvedItems.map(({ product, quantity, selectedVariant }) => (
                    <li
                      key={`${product.id}-${selectedVariant ?? "default"}`}
                      className="py-5 flex gap-4"
                    >
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={closeCartDrawer}
                        className="relative w-20 h-24 bg-[#F1ECE2] shrink-0 overflow-hidden border border-black/8"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/product/${product.slug}`}
                              onClick={closeCartDrawer}
                              className="font-editorial text-lg leading-snug hover:text-[#9C7938] transition-colors line-clamp-1"
                            >
                              {product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id, selectedVariant)}
                              aria-label={`Remove ${product.name} from bag`}
                              className="text-[#6E6A63] hover:text-red-700 transition-colors p-0.5"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          {selectedVariant && (
                            <p className="text-xs text-[#6E6A63] mt-0.5">{selectedVariant}</p>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-black/15 bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(product.id, quantity - 1, selectedVariant)
                              }
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#0B0B0B] hover:bg-[#F1ECE2] transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-mono">{quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(product.id, quantity + 1, selectedVariant)
                              }
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#0B0B0B] hover:bg-[#F1ECE2] transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <p className="text-sm font-medium text-[#9C7938]">
  {product.priceOnRequest
    ? "Price on Request"
    : formatPrice(product.price * quantity)}
</p>
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {resolvedItems.length > 0 && (
              <div className="p-6 bg-white border-t border-black/10 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6E6A63] uppercase tracking-[0.14em] text-xs">
                    Subtotal
                  </span>
                  <span className="font-editorial text-sm font-semibold text-[#9C7938]">
  Price on Request
</span>
                </div>
                <p className="text-xs text-[#6E6A63]">
                  Complimentary white-glove delivery & privilege codes calculated in bag or checkout.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/cart"
                    onClick={closeCartDrawer}
                    className="py-3 px-4 border border-[#0B0B0B] text-center text-xs uppercase tracking-[0.18em] hover:bg-[#F1ECE2] transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeCartDrawer}
                    className="py-3 px-4 bg-[#0B0B0B] text-[#FAF8F4] text-center text-xs uppercase tracking-[0.18em] hover:bg-[#9C7938] transition-colors"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
