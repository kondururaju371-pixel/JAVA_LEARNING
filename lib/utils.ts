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

  const discount = Math.round(((originalPrice - price) / originalPrice) * 100);
  return `${discount}% off`;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function getCategoryList(products: Product[]) {
  return Array.from(new Set(products.map((product) => product.category))).sort();
}
