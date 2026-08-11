import Link from "next/link";

export default function Hero() {
  return (
    <section className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-600 via-violet-600 to-fuchsia-600 px-6 py-14 text-white shadow-2xl shadow-sky-500/20 sm:px-10 lg:px-14">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-white/90">
            New arrivals
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Discover the world of playful wonders and smart toy shopping.
          </h1>
          <p className="max-w-2xl text-base text-slate-100/90 sm:text-lg">
            From cuddly plush pals to adventurous race cars, ToyBox brings a modern shopping experience built for kids and grown-up gift seekers.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              Shop Toys
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Search Bestsellers
            </Link>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-xl shadow-slate-950/10 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-200">Featured toy</p>
            <h2 className="mt-3 text-2xl font-semibold">Cuddle Cloud Teddy Bear</h2>
            <p className="mt-3 text-sm leading-6 text-slate-200/90">
              Soft, dreamy, and ready to join every bedtime story.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-xl shadow-slate-950/10 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-200">Gift guide</p>
            <h2 className="mt-3 text-2xl font-semibold">Top picks for every age</h2>
            <p className="mt-3 text-sm leading-6 text-slate-200/90">
              Discover accurate categories and toys that brighten every celebration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
