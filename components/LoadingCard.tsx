export default function LoadingCard() {
  return (
    <div className="animate-pulse rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-4 h-48 rounded-3xl bg-slate-200 dark:bg-slate-800" />
      <div className="space-y-3">
        <div className="h-3 w-32 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-48 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-11 rounded-[1.5rem] bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
}
