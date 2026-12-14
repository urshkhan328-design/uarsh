"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Edit3,
  Package,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { useStore } from "@/hooks/useStore";
import { formatDateTime, formatPrice } from "@/lib/format";
import { generateId, slugify, cn } from "@/lib/utils";
import { adminProductSchema, type AdminProductFormValues } from "@/lib/validations";
import type { OrderStatus, Product } from "@/types";

const ORDER_STATUSES: OrderStatus[] = [
  "Pending Review",
  "Atelier Preparing",
  "Dispatched",
  "Delivered",
  "Cancelled",
];

const STUDIO_IMAGE_PRESETS = [
  { label: "Cashmere Coat", value: "/images/products/fashion-coat.jpg" },
  { label: "Silk Slip Dress", value: "/images/products/fashion-dress.jpg" },
  { label: "Tuxedo Blazer", value: "/images/products/fashion-blazer.jpg" },
  { label: "Automatic Watch", value: "/images/products/watch-chronometre.jpg" },
  { label: "Rose Gold Watch", value: "/images/products/watch-lumiere.jpg" },
  { label: "Tortoiseshell Sunglasses", value: "/images/products/accessory-sunglasses.jpg" },
  { label: "Cashmere Scarf", value: "/images/products/accessory-scarf.jpg" },
  { label: "Calfskin Tote", value: "/images/products/bag-tote.jpg" },
  { label: "Lambskin Clutch", value: "/images/products/bag-clutch.jpg" },
  { label: "Leather Weekender", value: "/images/products/bag-weekender.jpg" },
  { label: "Carrara Marble Lamp", value: "/images/products/home-lamp.jpg" },
  { label: "Crystal Candle", value: "/images/products/home-candle.jpg" },
  { label: "Renewal Serum", value: "/images/products/beauty-serum.jpg" },
  { label: "Extrait de Parfum", value: "/images/products/beauty-parfum.jpg" },
];

export function AdminClient() {
  const {
    isHydrated,
    user,
    loginDemo,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetCatalog,
    orders,
    updateOrderStatus,
  } = useStore();

  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
  const [productQuery, setProductQuery] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState<OrderStatus | "All">("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AdminProductFormValues>({
    resolver: zodResolver(adminProductSchema) as never,
    defaultValues: {
      name: "",
      subtitle: "",
      description: "",
      price: 1200,
      compareAtPrice: undefined,
      category: "fashion",
      image: "/images/products/fashion-coat.jpg",
      badge: "New Arrival",
      stockCount: 10,
      featured: false,
      origin: "Milan, Italy",
      materials: "100% Virgin Cashmere",
      variantsText: "S, M, L",
    },
  });

  const currentImage = watch("image");

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
    );
  }, [products, productQuery]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === "All") return orders;
    return orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const totalDemoOrderVolume = useMemo(
    () => orders.reduce((acc, o) => acc + o.total, 0),
    [orders]
  );

  const lowStockCount = useMemo(
    () => products.filter((p) => p.stockCount <= 5).length,
    [products]
  );

  const openCreateModal = () => {
    setEditingProduct(null);
    reset({
      name: "",
      subtitle: "",
      description: "",
      price: 1250,
      compareAtPrice: undefined,
      category: "fashion",
      image: "/images/products/fashion-coat.jpg",
      badge: "New Arrival",
      stockCount: 10,
      featured: false,
      origin: "Paris, France",
      materials: "Handcrafted Atelier Materials",
      variantsText: "Standard Edition",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    reset({
      name: product.name,
      subtitle: product.subtitle,
      description: product.description,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      category: product.category,
      image: product.image,
      badge: product.badge ?? "None",
      stockCount: product.stockCount,
      featured: product.featured,
      origin: product.origin,
      materials: product.materials,
      variantsText: product.variants?.join(", ") ?? "",
    });
    setIsModalOpen(true);
  };

  const onSubmitProduct = (values: AdminProductFormValues) => {
    const categoryMeta = CATEGORY_MAP[values.category];
    const variants = values.variantsText
      ? values.variantsText
          .split(",")
          .map((v) => v.trim())
          .filter(Boolean)
      : undefined;

    const badge =
      values.badge && values.badge !== "None" ? values.badge : undefined;

    if (editingProduct) {
      const updated: Product = {
        ...editingProduct,
        name: values.name,
        subtitle: values.subtitle,
        description: values.description,
        price: Number(values.price),
        compareAtPrice: values.compareAtPrice ? Number(values.compareAtPrice) : undefined,
        category: values.category,
        categoryLabel: categoryMeta.name,
        image: values.image,
        badge,
        stockCount: Number(values.stockCount),
        inStock: Number(values.stockCount) > 0,
        featured: values.featured,
        origin: values.origin,
        materials: values.materials,
        variants,
      };
      updateProduct(updated);
    } else {
      const id = generateId("prod");
      const slugBase = slugify(values.name) || id;
      const uniqueSlug = products.some((p) => p.slug === slugBase)
        ? `${slugBase}-${id.slice(-4)}`
        : slugBase;

      const created: Product = {
        id,
        slug: uniqueSlug,
        name: values.name,
        subtitle: values.subtitle,
        description: values.description,
        price: Number(values.price),
        compareAtPrice: values.compareAtPrice ? Number(values.compareAtPrice) : undefined,
        category: values.category,
        categoryLabel: categoryMeta.name,
        rating: 5.0,
        reviewCount: 1,
        image: values.image,
        badge,
        variants,
        inStock: Number(values.stockCount) > 0,
        stockCount: Number(values.stockCount),
        featured: values.featured,
        sku: `LC-${values.category.slice(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 899)}`,
        origin: values.origin,
        materials: values.materials,
        specs: [
          { label: "Craft Origin", value: values.origin },
          { label: "Materials", value: values.materials },
        ],
        createdAt: new Date().toISOString(),
      };
      addProduct(created);
    }

    setIsModalOpen(false);
  };

  if (!isHydrated) {
    return (
      <div className="luxury-container py-16 animate-pulse space-y-6">
        <div className="h-10 w-64 bg-[#EAE4D7]" />
        <div className="h-80 w-full bg-[#EAE4D7]" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="py-16 lg:py-24 bg-[#FAF8F4] flex-1">
        <div className="luxury-container max-w-2xl">
          <div className="bg-[#0B0B0B] text-[#FAF8F4] border border-[#C5A059]/40 p-8 sm:p-12 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-white/8 text-[#C5A059] mx-auto flex items-center justify-center">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5A059]">
                Restricted Atelier Workspace
              </p>
              <h1 className="font-editorial text-4xl text-white">
                Admin Authorization Required
              </h1>
              <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed">
                {user
                  ? `You are currently signed in as ${user.name} (${user.role}). Switch to the clearly labeled Demo Admin account to manage products and orders.`
                  : "Sign in with the Demo Admin account to add/edit products and manage test-mode orders."}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => loginDemo("admin")}
                className="px-7 py-3.5 bg-[#C5A059] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#D8B979] transition-colors"
              >
                Activate Demo Admin (Julian Vance)
              </button>
              <Link
                href="/login"
                className="px-7 py-3.5 border border-white/25 text-white text-xs uppercase tracking-[0.2em] hover:border-[#C5A059]"
              >
                Go to Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-16 bg-[#FAF8F4] flex-1">
      <div className="luxury-container space-y-10">
        {/* Header */}
        <div className="border-b border-black/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#9C7938]">
                Atelier Operations
              </span>
              <span className="px-2 py-0.5 bg-[#0B0B0B] text-[#D8B979] text-[10px] uppercase tracking-[0.16em]">
                Demo Admin
              </span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openCreateModal}
              className="px-5 py-3 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.18em] hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Product
            </button>
            <button
              type="button"
              onClick={resetCatalog}
              className="px-4 py-3 border border-black/20 bg-white text-xs uppercase tracking-[0.16em] text-[#6E6A63] hover:text-[#0B0B0B] hover:border-[#0B0B0B] transition-colors inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-black/10 p-6 space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E6A63]">
              Active Catalog
            </p>
            <p className="font-editorial text-4xl">{products.length}</p>
            <p className="text-xs text-[#9C7938]">Across 6 departments</p>
          </div>

          <div className="bg-white border border-black/10 p-6 space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E6A63]">
              Recorded Orders
            </p>
            <p className="font-editorial text-4xl">{orders.length}</p>
            <p className="text-xs text-[#6E6A63]">Seeded + Test Mode checkouts</p>
          </div>

          <div className="bg-white border border-black/10 p-6 space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E6A63]">
              Demo Order Volume
            </p>
            <p className="font-editorial text-4xl">
              {formatPrice(totalDemoOrderVolume)}
            </p>
            <p className="text-xs text-amber-800 inline-flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Test Mode (Unpaid)
            </p>
          </div>

          <div className="bg-white border border-black/10 p-6 space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E6A63]">
              Low Stock Alerts
            </p>
            <p className="font-editorial text-4xl">{lowStockCount}</p>
            <p className="text-xs text-[#6E6A63]">5 or fewer units remaining</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-black/12 gap-6">
          <button
            type="button"
            onClick={() => setActiveTab("products")}
            className={cn(
              "pb-3.5 text-xs uppercase tracking-[0.2em] font-semibold inline-flex items-center gap-2 border-b-2 transition-colors",
              activeTab === "products"
                ? "border-[#C5A059] text-[#0B0B0B]"
                : "border-transparent text-[#6E6A63] hover:text-[#0B0B0B]"
            )}
          >
            <ShoppingBag className="w-4 h-4" /> Product Management ({products.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={cn(
              "pb-3.5 text-xs uppercase tracking-[0.2em] font-semibold inline-flex items-center gap-2 border-b-2 transition-colors",
              activeTab === "orders"
                ? "border-[#C5A059] text-[#0B0B0B]"
                : "border-transparent text-[#6E6A63] hover:text-[#0B0B0B]"
            )}
          >
            <Package className="w-4 h-4" /> Order Management ({orders.length})
          </button>
        </div>

        {/* Tab 1: Products */}
        {activeTab === "products" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative max-w-md w-full">
                <Search
                  className="w-4 h-4 text-[#6E6A63] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                  placeholder="Search catalog by title, SKU, department..."
                  aria-label="Search admin catalog"
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <p className="text-xs text-[#6E6A63]">
                Changes sync immediately with Shop, Categories, and Product pages.
              </p>
            </div>

            <div className="bg-white border border-black/10 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="border-b border-black/10 bg-[#F3EFE6] text-[11px] uppercase tracking-[0.18em] text-[#6E6A63]">
                    <th className="py-3.5 px-4 font-semibold">Piece</th>
                    <th className="py-3.5 px-4 font-semibold">SKU</th>
                    <th className="py-3.5 px-4 font-semibold">Department</th>
                    <th className="py-3.5 px-4 font-semibold">Price</th>
                    <th className="py-3.5 px-4 font-semibold">Stock</th>
                    <th className="py-3.5 px-4 font-semibold">Status</th>
                    <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8 text-sm">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-[#FAF8F4]/70">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-11 h-14 bg-[#F1ECE2] shrink-0 overflow-hidden border border-black/8">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="44px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <Link
                              href={`/product/${product.slug}`}
                              className="font-medium text-[#0B0B0B] hover:text-[#9C7938]"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs text-[#6E6A63]">
                              {product.origin}
                              {product.featured ? " · Featured" : ""}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#6E6A63]">
                        {product.sku}
                      </td>
                      <td className="py-3.5 px-4 text-xs uppercase tracking-[0.14em]">
                        {product.categoryLabel}
                      </td>
                      <td className="py-3.5 px-4 font-medium">
                        {formatPrice(product.price)}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs">
                        {product.stockCount}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={cn(
                            "px-2.5 py-1 text-[10px] uppercase tracking-[0.14em]",
                            product.inStock
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                              : "bg-red-50 text-red-800 border border-red-200"
                          )}
                        >
                          {product.inStock ? "In Stock" : "Sold Out"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          aria-label={`Edit ${product.name}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 border border-black/15 text-xs hover:border-[#C5A059] hover:text-[#9C7938]"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(product.id)}
                          aria-label={`Delete ${product.name}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 border border-black/15 text-xs text-red-700 hover:bg-red-50 hover:border-red-300"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Orders */}
        {activeTab === "orders" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {(["All", ...ORDER_STATUSES] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setOrderStatusFilter(status)}
                    className={cn(
                      "px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] border transition-colors",
                      orderStatusFilter === status
                        ? "bg-[#0B0B0B] text-[#FAF8F4] border-[#0B0B0B]"
                        : "bg-white text-[#6E6A63] border-black/12 hover:border-[#0B0B0B]"
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="bg-white border border-black/10 p-12 text-center text-sm text-[#6E6A63]">
                No orders match the selected status filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <article
                    key={order.id}
                    className="bg-white border border-black/10 p-6 space-y-4"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/8 pb-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm font-semibold">
                            {order.orderNumber}
                          </span>
                          <span className="px-2 py-0.5 bg-amber-50 border border-amber-200 text-amber-900 font-mono text-[10px]">
                            {order.paymentStatus}
                          </span>
                        </div>
                        <p className="text-xs text-[#6E6A63] mt-1">
                          {order.customerName} ({order.customerEmail}) ·{" "}
                          {formatDateTime(order.createdAt)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <div className="text-right">
                          <p className="text-[10px] uppercase tracking-[0.16em] text-[#6E6A63]">
                            Demo Total
                          </p>
                          <p className="font-editorial text-2xl font-semibold">
                            {formatPrice(order.total)}
                          </p>
                        </div>

                        <div>
                          <label
                            htmlFor={`order-status-${order.id}`}
                            className="sr-only"
                          >
                            Fulfillment status for {order.orderNumber}
                          </label>
                          <select
                            id={`order-status-${order.id}`}
                            value={order.status}
                            onChange={(e) =>
                              updateOrderStatus(order.id, e.target.value as OrderStatus)
                            }
                            className="px-3.5 py-2 bg-[#FAF8F4] border border-black/20 text-xs uppercase tracking-[0.12em] font-medium focus:outline-none focus:border-[#C5A059]"
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#6E6A63]">
                      <div className="flex flex-wrap gap-2">
                        {order.items.map((item) => (
                          <span
                            key={`${item.productId}-${item.selectedVariant ?? "d"}`}
                            className="px-2.5 py-1 bg-[#FAF8F4] border border-black/8 text-[#0B0B0B]"
                          >
                            {item.quantity}× {item.name}
                          </span>
                        ))}
                      </div>
                      <span>
                        Ship to: {order.shippingAddress.city},{" "}
                        {order.shippingAddress.state} ({order.shippingAddress.country})
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={editingProduct ? "Edit Product" : "Add New Product"}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF8F4] border border-black/15 p-6 sm:p-8 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#9C7938]">
                    Catalog Editor
                  </p>
                  <h2 className="font-editorial text-3xl">
                    {editingProduct ? `Edit ${editingProduct.name}` : "Add New Creation"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close modal"
                  className="p-1.5 text-[#6E6A63] hover:text-[#0B0B0B]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmitProduct)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-1">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      {...register("name")}
                      className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-700 mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-1">
                      Subtitle *
                    </label>
                    <input
                      type="text"
                      {...register("subtitle")}
                      className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                    />
                    {errors.subtitle && (
                      <p className="text-xs text-red-700 mt-1">{errors.subtitle.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-1">
                      Department *
                    </label>
                    <select
                      {...register("category")}
                      className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-1">
                      Badge
                    </label>
                    <select
                      {...register("badge")}
                      className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="None">None</option>
                      <option value="Atelier">Atelier</option>
                      <option value="Limited Edition">Limited Edition</option>
                      <option value="Bestseller">Bestseller</option>
                      <option value="New Arrival">New Arrival</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-1">
                      Price (USD) *
                    </label>
                    <input
                      type="number"
                      step="1"
                      {...register("price")}
                      className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                    />
                    {errors.price && (
                      <p className="text-xs text-red-700 mt-1">{errors.price.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-1">
                      Stock Count *
                    </label>
                    <input
                      type="number"
                      step="1"
                      {...register("stockCount")}
                      className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                    />
                    {errors.stockCount && (
                      <p className="text-xs text-red-700 mt-1">{errors.stockCount.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-1">
                      Craft Origin *
                    </label>
                    <input
                      type="text"
                      {...register("origin")}
                      className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                    />
                    {errors.origin && (
                      <p className="text-xs text-red-700 mt-1">{errors.origin.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-1">
                      Materials *
                    </label>
                    <input
                      type="text"
                      {...register("materials")}
                      className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                    />
                    {errors.materials && (
                      <p className="text-xs text-red-700 mt-1">{errors.materials.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2 space-y-2">
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63]">
                      Studio Photography Preset or Path *
                    </label>
                    <select
                      value={
                        STUDIO_IMAGE_PRESETS.some((p) => p.value === currentImage)
                          ? currentImage
                          : ""
                      }
                      onChange={(e) => {
                        if (e.target.value) {
                          setValue("image", e.target.value, { shouldValidate: true });
                        }
                      }}
                      className="w-full px-3.5 py-2 bg-white border border-black/15 text-xs focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="">Select a local studio image preset...</option>
                      {STUDIO_IMAGE_PRESETS.map((preset) => (
                        <option key={preset.value} value={preset.value}>
                          {preset.label} ({preset.value})
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      {...register("image")}
                      className="w-full px-3.5 py-2 bg-white border border-black/15 text-xs font-mono focus:outline-none focus:border-[#C5A059]"
                    />
                    {errors.image && (
                      <p className="text-xs text-red-700 mt-1">{errors.image.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-1">
                      Variants (comma-separated)
                    </label>
                    <input
                      type="text"
                      {...register("variantsText")}
                      placeholder="Obsidian, Warm Ivory"
                      className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6A63] mb-1">
                      Editorial Description *
                    </label>
                    <textarea
                      rows={3}
                      {...register("description")}
                      className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#C5A059]"
                    />
                    {errors.description && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.description.message}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="inline-flex items-center gap-2.5 text-sm cursor-pointer">
                      <input
                        type="checkbox"
                        {...register("featured")}
                        className="accent-[#0B0B0B] w-4 h-4"
                      />
                      Feature on Homepage Curated Edit
                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-black/10">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-3 border border-black/20 bg-white text-xs uppercase tracking-[0.18em]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-7 py-3 bg-[#0B0B0B] text-[#FAF8F4] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C5A059] hover:text-[#0B0B0B] transition-colors"
                  >
                    {editingProduct ? "Save Changes" : "Publish Creation"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
