import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** The five things sales needs for a price — the same fields the quote form asks for. */
export const PRICE_CHECKLIST = [
  "Product and size",
  "Quantity (pieces or m²)",
  "Site location",
  "Delivery or collection",
  "When you need it",
] as const;

export function PriceChecklist({ className }: { className?: string }) {
  return (
    <div className={className}>
      <h3 className="font-display text-lg font-extrabold leading-tight">What to send us for a price</h3>
      <ul className="mt-3 space-y-2">
        {PRICE_CHECKLIST.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[15px] leading-snug">
            <Check
              className="mt-0.5 size-[18px] shrink-0 text-accent-ink"
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
