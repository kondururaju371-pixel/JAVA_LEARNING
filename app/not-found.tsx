import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-24 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-3xl border border-slate-200 bg-white/85 px-10 py-16 shadow-2xl shadow-slate-200/40 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
        <div className="rounded-full bg-indigo-500/10 px-5 py-4 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300">
          <p className="text-sm font-semibold uppercase tracking-[0.3em]">404</p>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="max-w-xl text-center text-base text-slate-600 dark:text-slate-300">
          The toy aisle you were looking for is hiding behind a cloud of bubbles. Let&apos;s go back to the shop and continue browsing our playful collection.
        </p>
        <Link
          href="/"
          className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
