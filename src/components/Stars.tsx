import { Star } from "lucide-react";

export default function Stars({ rating = 5, size = 15 }: { rating?: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? "fill-copper-2 text-copper-2" : "text-line fill-line"}
        />
      ))}
    </span>
  );
}
