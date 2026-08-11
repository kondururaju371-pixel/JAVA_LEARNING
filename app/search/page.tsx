"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/data/toys";
import SearchBar from "@/components/SearchBar";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(
    () =>
      products.filter((product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar cartCount={0} />
      <main className="space-y-12 px-6 py-8 sm:px-8 lg:px-10">
        <section className="mx-auto max-w-7xl space-y-6">
          <div className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-500">Search</p>
            <h1 className="text-4xl font-semibold">Find the perfect toy</h1>
            <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400">
              Search by product name or category and preview results instantly.
            </p>
          </div>
          <div className="mx-auto max-w-2xl">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
              <SearchBar query={query} onChange={setQuery} />
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {query ? `${filteredProducts.length} result(s) for "${query}"` : "Start typing to discover toys."}
            </p>
          </div>
          {query ? <ProductGrid products={filteredProducts} /> : null}
        </section>
      </main>
      <Footer />
    </div>
  );
}
