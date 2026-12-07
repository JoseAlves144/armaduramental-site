import { cn } from "@/lib/ui/cn";
import { MAX_RATING, ratingLabel } from "../domain/book";

/** Estrelas da nota pessoal. Leitores de tela ouvem "Nota 4 de 5"; as estrelas em si são decorativas. */
export function StarRating({ rating, size = 18, className }: { rating: number; size?: number; className?: string }) {
  return (
    <span role="img" aria-label={ratingLabel(rating)} className={cn("inline-flex items-center gap-0.5", className)}>
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <svg
          key={index}
          aria-hidden
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={index < rating ? "fill-current text-ink" : "fill-none stroke-current text-ink-muted"}
          strokeWidth={1.5}
        >
          <path d="M12 2.8l2.84 5.76 6.36.92-4.6 4.49 1.08 6.33L12 17.31l-5.68 2.99 1.08-6.33-4.6-4.49 6.36-.92z" />
        </svg>
      ))}
    </span>
  );
}
