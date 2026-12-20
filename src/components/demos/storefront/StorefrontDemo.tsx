"use client";

import {
  CheckCircle2,
  Headphones,
  Lamp,
  Laptop,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { DemoTopBar } from "@/components/DemoTopBar";
import { formatCurrency } from "@/lib/utils";
import { PRODUCTS, type Product } from "./data";

interface CartItem {
  product: Product;
  variant: string;
  quantity: number;
}

const CART_KEY = "mp_aura_cart_v1";

function ProductIcon({ category }: { category: Product["category"] }) {
  if (category === "Audio") return <Headphones className="h-12 w-12 text-white/90" />;
  if (category === "Lighting") return <Lamp className="h-12 w-12 text-white/90" />;
  if (category === "Workspace") return <Laptop className="h-12 w-12 text-white/90" />;
  return <Package className="h-12 w-12 text-white/90" />;
}

export function StorefrontDemo() {
  const [category, setCategory] = useState<"All" | Product["category"]>("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderDone, setOrderDone] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistCart = (next: CartItem[]) => {
    setCart(next);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const openQuickView = (product: Product) => {
    setQuickView(product);
    setSelectedVariant(product.variants[0]);
  };

  const addToCart = (product: Product, variant: string) => {
    const existing = cart.find(
      (item) => item.product.id === product.id && item.variant === variant
    );
    if (existing) {
      persistCart(
        cart.map((item) =>
          item.product.id === product.id && item.variant === variant
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      persistCart([...cart, { product, variant, quantity: 1 }]);
    }
    setOrderDone(null);
    setQuickView(null);
    setCartOpen(true);
  };

  const updateQty = (productId: string, variant: string, delta: number) => {
    const next = cart
      .map((item) =>
        item.product.id === productId && item.variant === variant
          ? { ...item, quantity: item.quantity + delta }
          : item
      )
      .filter((item) => item.quantity > 0);
    persistCart(next);
  };

  const removeItem = (productId: string, variant: string) => {
    persistCart(
      cart.filter((item) => !(item.product.id === productId && item.variant === variant))
    );
  };

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      const catMatch = category === "All" || p.category === category;
      const q = search.trim().toLowerCase();
      const qMatch =
        !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, search, sortBy]);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = Math.max(0, subtotal - discount);

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === "WELCOME10") {
      setPromoApplied(true);
    }
  };

  const handleCheckout = () => {
    const id = `AUR-${Math.floor(10000 + Math.random() * 89999)}`;
    setOrderDone(id);
    persistCart([]);
    setPromoApplied(false);
    setPromoInput("");
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <DemoTopBar
        title="Aura Store"
        badge="E-Commerce Demo"
        note="Try promo code WELCOME10 in cart"
      />

      {/* Storefront Header */}
      <div className="border-b border-[var(--border)] bg-[var(--surface)]/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Curated Minimalist Gear
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Elevate your daily workspace
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            Cart ({itemCount})
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(["All", "Workspace", "Audio", "Lighting", "Accessories"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  category === cat
                    ? "bg-emerald-600 text-white"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[var(--text-muted)]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="h-9 rounded-lg border border-[var(--border)] bg-[var(--surface)] pl-8 pr-3 text-xs outline-none focus:border-emerald-500"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
              }
              className="h-9 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition hover:border-emerald-500 hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => openQuickView(product)}
                className={`relative flex h-44 w-full items-center justify-center bg-gradient-to-br ${product.gradient} cursor-pointer`}
              >
                {product.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-slate-950/70 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                    {product.badge}
                  </span>
                )}
                <ProductIcon category={product.category} />
              </button>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span>{product.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <h2 className="mt-1.5 text-sm font-bold">{product.name}</h2>
                <p className="mt-1 flex-1 text-xs leading-relaxed text-[var(--text-muted)] line-clamp-2">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                  <span className="text-base font-bold">{formatCurrency(product.price)}</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium hover:border-emerald-500 cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(product, product.variants[0])}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick View Modal */}
      {quickView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
            <div className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${quickView.gradient}`}>
              <ProductIcon category={quickView.category} />
              <button
                type="button"
                onClick={() => setQuickView(null)}
                className="absolute right-3 top-3 rounded-full bg-slate-950/60 p-1.5 text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {quickView.category}
                  </span>
                  <h3 className="text-xl font-bold">{quickView.name}</h3>
                </div>
                <span className="text-xl font-bold">{formatCurrency(quickView.price)}</span>
              </div>
              <p className="mt-3 text-sm text-[var(--text-muted)]">{quickView.description}</p>

              <div className="mt-5">
                <p className="text-xs font-semibold text-[var(--text-muted)]">Select Finish</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {quickView.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                        selectedVariant === variant
                          ? "border-emerald-600 bg-emerald-600/10 text-emerald-600 dark:text-emerald-400"
                          : "border-[var(--border)] text-[var(--text-muted)]"
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => addToCart(quickView, selectedVariant || quickView.variants[0])}
                className="mt-6 w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 cursor-pointer"
              >
                Add to Cart · {formatCurrency(quickView.price)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slide-over Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--surface)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <h3 className="text-base font-bold">Shopping Cart ({itemCount})</h3>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface-muted)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {orderDone ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                  <h4 className="mt-3 text-lg font-bold">Order Confirmed!</h4>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Simulated order <span className="font-mono font-semibold">{orderDone}</span> has been placed successfully.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderDone(null);
                      setCartOpen(false);
                    }}
                    className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center text-sm text-[var(--text-muted)]">
                  Your cart is empty. Add a product to test the checkout flow.
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={`${item.product.id}-${item.variant}`}
                      className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3"
                    >
                      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${item.product.gradient}`}>
                        <Package className="h-6 w-6 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{item.product.name}</p>
                        <p className="text-[11px] text-[var(--text-muted)]">{item.variant}</p>
                        <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          {formatCurrency(item.product.price * item.quantity)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => updateQty(item.product.id, item.variant, -1)}
                          className="rounded border border-[var(--border)] p-1 cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.product.id, item.variant, 1)}
                          className="rounded border border-[var(--border)] p-1 cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id, item.variant)}
                          className="ml-1 rounded p-1 text-[var(--text-muted)] hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && !orderDone && (
              <div className="border-t border-[var(--border)] p-5 space-y-3">
                <div className="flex gap-2">
                  <input
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (WELCOME10)"
                    className="h-9 flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-xs outline-none"
                  />
                  <button
                    type="button"
                    onClick={applyPromo}
                    className="rounded-lg border border-[var(--border)] px-3 text-xs font-semibold hover:border-emerald-500 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>

                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-[var(--text-muted)]">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-emerald-500">
                      <span>WELCOME10 (10% off)</span>
                      <span>-{formatCurrency(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[var(--border)] pt-2 font-bold">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 cursor-pointer"
                >
                  Complete Simulated Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
