"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (value: number) => void;
  max?: number;
}

export default function QuantitySelector({ quantity, onChange, max = 99 }: QuantitySelectorProps) {
  const decrease = () => onChange(Math.max(1, quantity - 1));
  const increase = () => onChange(Math.min(max, quantity + 1));

  return (
    <div className="inline-flex items-center rounded-3xl border border-slate-200 bg-white p-1 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <button
        type="button"
        onClick={decrease}
        className="inline-flex h-11 w-11 items-center justify-center text-slate-500 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label="Decrease quantity"
      >
        <Minus size={18} />
      </button>
      <span className="mx-3 min-w-[2rem] text-center font-semibold">{quantity}</span>
      <button
        type="button"
        onClick={increase}
        className="inline-flex h-11 w-11 items-center justify-center text-slate-500 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label="Increase quantity"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}
