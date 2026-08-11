"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import type { Product } from "@/types/product";

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(price);
}

export function formatSavings(price: number, originalPrice: number) {
  if (originalPrice <= price) {
    return null;
  }

  const discount = Math.round(((originalPrice - price) / originalPrice) * 10);
  return `${discount}% off`;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function getCategoryList(products: Product[]) {
  return Array.from(new Set(products.map((product) => product.category))).sort();
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm shadow-slate-200/40 transition-transform duration-300 hover:-translate-y-2 dark:border-slate-800 dark:bg-slate-950">
      <Link href={`/products/${product.id}`} className="block overflow-hidden">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 transition duration-500 group-hover:scale-[1.02] dark:bg-slate-900">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </Link>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
              {product.category}
            </p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
              {product.name}
            </h3>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Add to wishlist"
          >
            <Heart size={18} />
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(product.price)}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            {product.rating} ★
          </span>
        </div>
        <div className="flex items-center gap-2">
          {formatSavings(product.price, product.originalPrice) ? (
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
              {formatSavings(product.price, product.originalPrice)}
            </span>
          ) : null}
          <span className="text-xs text-slate-500 line-through dark:text-slate-600">
            {formatPrice(product.originalPrice)}
          </span>
        </div>
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          <ShoppingCart size={16} />
          Add to cart
        </button>
      </div>
    </article>
  );
}