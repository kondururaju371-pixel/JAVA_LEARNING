import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function CartDrawer() {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center gap-4">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-500 text-white">
          <ShoppingBag size={24} />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-500">Cart summary</p>
          <p className="text-lg font-semibold text-slate-950 dark:text-white">Items ready for checkout</p>
        </div>
      </div>
      <div className="mt-6 text-sm text-slate-600 dark:text-slate-400">
        Your selected toys will appear here once you add them from the product pages.
      </div>
      <Link
        href="/cart"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
      >
        View cart
      </Link>
    </div>
  );
}
