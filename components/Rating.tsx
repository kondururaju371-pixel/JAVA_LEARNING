import { Star } from "lucide-react";

interface RatingProps {
  value: number;
  reviews?: number;
}

export default function Rating({ value, reviews }: RatingProps) {
  const filledStars = Math.round(value);

  return (
    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={index < filledStars ? "text-amber-400" : "text-slate-300"}
            size={14}
          />
        ))}
      </div>
      <span className="font-medium text-slate-900 dark:text-slate-100">{value.toFixed(1)}</span>
      {reviews ? <span className="text-slate-500 dark:text-slate-400">({reviews})</span> : null}
    </div>
  );
}
