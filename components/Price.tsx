import { formatPrice, formatSavings } from "@/lib/utils";

interface PriceProps {
  price: number;
  originalPrice: number;
}

export default function Price({ price, originalPrice }: PriceProps) {
  const savings = formatSavings(price, originalPrice);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="text-3xl font-semibold text-slate-950 dark:text-white">{formatPrice(price)}</p>
      {savings ? (
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
          {savings}
        </span>
      ) : null}
      <span className="text-sm text-slate-500 line-through dark:text-slate-500">{formatPrice(originalPrice)}</span>
    </div>
  );
}
