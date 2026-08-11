import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Heart } from "lucide-react";

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar cartCount={0} />
      <main className="px-6 py-12 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-4xl space-y-6 rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center gap-4">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
              <Heart size={24} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-rose-500">Wishlist</p>
              <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">Favorites saved for later</h1>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-400">Your best-loved toys will appear here when you add them from the product pages.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
