import Link from "next/link";

interface CategoryCardProps {
  name: string;
}

export default function CategoryCard({ name }: CategoryCardProps) {
  return (
    <Link
      href={`/products?category={encodeURIComponent(name)}`}
      className="rounded-3xl border border-slate-200 bg-white px-5 py-6 text-center text-sm font-semibold text-slate-900 transition hover:border-sky-300 hover:bg-sky-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-sky-500 dark:hover:bg-slate-900"
    >
      {name}
    </Link>
  );
}
