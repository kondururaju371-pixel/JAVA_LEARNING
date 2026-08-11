import Link from "next/link";

interface BreadcrumbProps {
  path: Array<{ label: string; href?: string }>;
}

export default function Breadcrumb({ path }: BreadcrumbProps) {
  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
      {path.map((item, index) => (
        <span key={item.label} className="inline-flex items-center gap-2">
          {item.href ? (
            <Link href={item.href} className="transition hover:text-slate-900 dark:hover:text-white">
              {item.label}
            </Link>
          ) : (
            <span>{item.label}</span>
          )}
          {index < path.length - 1 ? <span aria-hidden="true">/</span> : null}
        </span>
      ))}
    </nav>
  );
}
