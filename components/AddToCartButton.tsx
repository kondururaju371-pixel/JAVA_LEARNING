import { ShoppingCart } from "lucide-react";

interface AddToCartButtonProps {
  onClick: () => void;
  label?: string;
}

export default function AddToCartButton({ onClick, label = "Add to cart" }: AddToCartButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
    >
      <ShoppingCart size={18} />
      {label}
    </button>
  );
}
