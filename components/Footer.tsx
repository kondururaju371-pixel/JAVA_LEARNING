import { Mail, Instagram, Twitter, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-6 py-14 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">ToyBox</p>
          <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Find joy in every toy.</h2>
          <p className="max-w-lg text-slate-600 dark:text-slate-400">
            Curated toys for every age, mood, and gift moment. Safe, stylish, and designed for playful memories.
          </p>
          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
            <Phone size={18} /> <span>+1 (555) 123-4589</span>
          </div>
          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
            <Mail size={18} /> <span>support@toybox.com</span>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Explore</h3>
          <ul className="mt-4 space-y-3 text-slate-600 dark:text-slate-400">
            <li>
              <Link href="/products" className="transition hover:text-slate-900 dark:hover:text-white">
                Shop Toys
              </Link>
            </li>
            <li>
              <Link href="/search" className="transition hover:text-slate-900 dark:hover:text-white">
                Search
              </Link>
            </li>
            <li>
              <Link href="/cart" className="transition hover:text-slate-900 dark:hover:text-white">
                Your Cart
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className="transition hover:text-slate-900 dark:hover:text-white">
                Wishlist
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Stay in touch</h3>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Subscribe for new arrivals, playful ideas, and exclusive offers.
          </p>
          <form className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Email address"
              className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-200/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
            <button className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200">
              Subscribe
            </button>
          </form>
          <div className="mt-8 flex items-center gap-4 text-slate-600 dark:text-slate-300">
            <Link href="#" className="transition hover:text-slate-900 dark:hover:text-white">
              <Instagram size={20} />
            </Link>
            <Link href="#" className="transition hover:text-slate-900 dark:hover:text-white">
              <Twitter size={20} />
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © 2026 ToyBox. Crafted for playful shopping.
      </div>
    </footer>
  );
}
