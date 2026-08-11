import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/toys";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import Rating from "@/components/Rating";
import Price from "@/components/Price";
import QuantitySelector from "@/components/QuantitySelector";
import ProductGallery from "@/components/ProductGallery";
import { formatPrice } from "@/lib/utils";
import { ShoppingCart, Heart } from "lucide-react";

interface ProductPageProps {
  params: { id: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((item) => item.id === params.id);

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-20 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Navbar cartCount={0} />
        <main className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
          <h1 className="text-3xl font-semibold">Product not found</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400">The toy you are looking for can&apos;t be found. Please return to the shop.</p>
          <Link href="/products" className="mt-8 inline-flex rounded-full bg-slate-950 px-6 py-3 text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400">
            Browse Toys
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar cartCount={0} />
      <main className="space-y-12 px-6 py-8 sm:px-8 lg:px-10">
        <section className="mx-auto max-w-7xl space-y-6">
          <Breadcrumb
            path={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              { label: product.name },
            ]}
          />
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <ProductGallery images={product.images} />
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
                <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Description</h2>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">{product.description}</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Brand</p>
                    <p className="mt-2 font-semibold text-slate-900 dark:text-white">{product.brand}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Age</p>
                    <p className="mt-2 font-semibold text-slate-900 dark:text-white">{product.age}</p>
                  </div>
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{product.category}</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{product.name}</h1>
                  </div>
                  <div className="inline-flex rounded-3xl bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    {product.stock} in stock
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <Rating value={product.rating} reviews={product.reviews} />
                  <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                    {product.reviews} reviews
                  </div>
                </div>
                <div className="mt-6">
                  <Price price={product.price} originalPrice={product.originalPrice} />
                </div>
                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <button className="inline-flex items-center justify-center gap-2 rounded-3xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400">
                      <ShoppingCart size={18} /> Add to cart
                    </button>
                    <button className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-700">
                      <Heart size={18} /> Wishlist
                    </button>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                    Select quantity, choose colors, and enjoy fast checkout.
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
                <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Specifications</h2>
                <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <div className="flex justify-between gap-3 rounded-3xl bg-slate-50 px-4 py-3 dark:bg-slate-900">
                    <span>Age range</span>
                    <span>{product.age}</span>
                  </div>
                  <div className="flex justify-between gap-3 rounded-3xl bg-slate-50 px-4 py-3 dark:bg-slate-900">
                    <span>Category</span>
                    <span>{product.category}</span>
                  </div>
                  <div className="flex justify-between gap-3 rounded-3xl bg-slate-50 px-4 py-3 dark:bg-slate-900">
                    <span>Colors</span>
                    <span>{product.colors.join(", ")}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
