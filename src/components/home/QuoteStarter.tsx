import { useId, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { categories } from "@/data/products";
import { quantityUnits } from "@/lib/quote-shared";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";

/** Same key QuoteDialog uses to restore an unsent draft when it opens. */
const QUOTE_DRAFT_KEY = "midrift:quote-draft";

type Unit = (typeof quantityUnits)[number];
const units = quantityUnits.filter((u) => ["pieces", "square metres", "cubic metres", "metres", "trips / loads"].includes(u));

/**
 * Compact quote starter (tablet hero / desktop "How to order").
 * Collects product, quantity and site town, then opens the shared QuoteDialog.
 * Answers go to the dialog through openQuote's `prefill` option. They are also
 * merged into the dialog's own unsent-draft store as a fallback, so they still
 * arrive if the dialog only restores the draft.
 */
export function QuoteStarter({ className, headingLevel = "h2" }: { className?: string; headingLevel?: "h2" | "h3" }) {
  const { openQuote } = useQuote();
  const uid = useId();
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState<Unit>("pieces");
  const [town, setTown] = useState("");
  const H = headingLevel;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      const raw = localStorage.getItem(QUOTE_DRAFT_KEY);
      const draft = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
      const next: Record<string, unknown> = { ...draft };
      if (quantity.trim()) {
        next["quantity"] = quantity.trim();
        next["unit"] = unit;
      }
      if (town.trim()) {
        next["locationText"] = town.trim();
        next["deliveryMode"] = "delivery";
      }
      localStorage.setItem(QUOTE_DRAFT_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable: the dialog still opens */
    }
    track("quote_starter_continue", { source_page: "/", product: product || "none" });
    openQuote({
      sourcePage: "/",
      ...(product ? { product } : {}),
      prefill: {
        ...(quantity.trim() ? { quantity: quantity.trim(), unit } : {}),
        ...(town.trim() ? { locationText: town.trim(), deliveryMode: "delivery" as const } : {}),
      },
    });
  };

  const field =
    "block w-full min-h-12 rounded-[4px] border border-hairline bg-background px-3 text-base text-foreground outline-none focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-foreground/20";
  const label = "mb-1.5 block text-sm font-semibold text-foreground";

  return (
    <form
      onSubmit={onSubmit}
      aria-labelledby={`${uid}-title`}
      className={cn("rounded-[4px] border border-hairline bg-card p-5 text-card-foreground shadow-sm sm:p-6", className)}
    >
      <H id={`${uid}-title`} className="font-display text-xl font-bold leading-tight">
        Start a written quote
      </H>
      <p className="mt-1.5 text-sm text-muted-foreground">Three details now, the rest in the next step.</p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor={`${uid}-product`} className={label}>
            Product
          </label>
          <select
            id={`${uid}-product`}
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className={field}
          >
            <option value="">Choose a product family</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
            <option value="Other">Other / not sure</option>
          </select>
        </div>

        <div>
          <label htmlFor={`${uid}-qty`} className={label}>
            Quantity <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <div className="flex gap-2">
            <input
              id={`${uid}-qty`}
              inputMode="decimal"
              autoComplete="off"
              placeholder="e.g. 500"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className={cn(field, "min-w-0 flex-1")}
            />
            <select
              aria-label="Quantity unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
              className={cn(field, "w-[9.5rem] shrink-0")}
            >
              {units.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={`${uid}-town`} className={label}>
            Site town <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id={`${uid}-town`}
            autoComplete="address-level2"
            placeholder="e.g. Nakuru"
            value={town}
            onChange={(e) => setTown(e.target.value)}
            className={field}
          />
        </div>
      </div>

      <button
        type="submit"
        aria-haspopup="dialog"
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 text-[15px] font-semibold text-accent-foreground transition-[transform,filter] duration-150 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:scale-[0.98] motion-reduce:active:scale-100"
      >
        Continue
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        You get a reference number and a PDF copy of your request.
      </p>
    </form>
  );
}
