import { categories, products } from "@/data/toys";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/CategoryCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar cartCount={0} />
      <main className="space-y-14 px-6 py-8 sm:px-8 lg:px-10">
        <Hero />

        <section className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-500">Categories</p>
              <h2 className="mt-2 text-3xl font-semibold">Shop by toy type</h2>
            </div>
            <a href="/products" className="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
              Browse all toys
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {categories.slice(0, 4).map((category) => (
              <CategoryCard key={category} name={category} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Featured</p>
              <h2 className="mt-2 text-3xl font-semibold">Best selling toys</h2>
            </div>
            <a href="/products" className="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
              View all products
            </a>
          </div>
          <ProductGrid products={products.slice(0, 6)} />
        </section>

        <section className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">New arrivals</p>
              <h2 className="mt-2 text-3xl font-semibold">Just landed</h2>
            </div>
            <a href="/products" className="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
              See new toys
            </a>
          </div>
          <ProductGrid products={products.slice(6, 12)} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
