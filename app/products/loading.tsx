export default function ProductsLoading() {
  return (
    <div className="min-h-[60vh] px-6 py-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="mb-4 h-56 rounded-3xl bg-slate-200 dark:bg-slate-800" />
            <div className="space-y-3">
              <div className="h-4 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-5 w-40 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-11 rounded-[1.5rem] bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
