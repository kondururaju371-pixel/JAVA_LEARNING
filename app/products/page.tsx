import Link from "next/link";
import { products, categories } from "@/data/toys";
import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/CategoryCard";
import { getCategoryList } from "@/lib/utils";

interface ProductsPageProps {
  searchParams?: { category?: string };
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  const activeCategory = searchParams?.category;
  const filteredProducts = activeCategory
    ? products.filter((product) => product.category === activeCategory)
    : products;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar cartCount={0} />
      <main className="space-y-12 px-6 py-8 sm:px-8 lg:px-10">
        <section className="mx-auto max-w-7xl space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-500">All toys</p>
              <h1 className="text-4xl font-semibold">Toy collection</h1>
              <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
                Browse our playful inventory with easy filters, curated picks, and built-in wishlist features.
              </p>
            </div>
            <Link href="/" className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-700">
              Back home
            </Link>
          </div>

          <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
            <aside className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
              <div>
                <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Filter by category</h2>
                <div className="mt-4 grid gap-3">
                  {getCategoryList(products).map((category) => (
                    <CategoryCard key={category} name={category} />
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Sort & price</h2>
                <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <p className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                    Popularity, new arrivals, and price filters are coming soon.
                  </p>
                </div>
              </div>
            </aside>

            <div className="space-y-6">
              {activeCategory ? (
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Showing results for <span className="font-semibold text-slate-900 dark:text-white">{activeCategory}</span>
                </p>
              ) : null}
              <ProductGrid products={filteredProducts} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
