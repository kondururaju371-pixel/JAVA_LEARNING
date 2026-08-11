export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-white to-sky-100 px-4 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-2xl shadow-slate-200/40 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
        <div className="h-16 w-16 animate-pulse rounded-full bg-sky-400/20 dark:bg-sky-500/20" />
        <p className="text-center text-lg font-semibold text-slate-900 dark:text-slate-100">
          Loading ToyBox…
        </p>
      </div>
    </div>
  );
}
