import { useId, useState } from "react";
import { useQuote } from "@/components/site/QuoteProvider";
import { WhatsAppPriceLink } from "./ProductCtas";

const parse = (v: string) => {
  const n = Number.parseFloat(v.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

const fmt = (n: number) => (Math.round(n * 100) / 100).toLocaleString("en-KE", { maximumFractionDigits: 2 });

/**
 * Paved-area helper: length × width = m², with the optional 5% for cuts at edges
 * and curves that our Resources guide recommends. Pure arithmetic; it does not
 * turn m² into pieces, because units per m² are confirmed with the quotation.
 */
export function AreaCalculator({ product }: { product: string }) {
  const ids = { l: useId(), w: useId(), cuts: useId(), out: useId() };
  const { openQuote } = useQuote();
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [cuts, setCuts] = useState(true);
  const area = parse(length) * parse(width);
  const total = cuts ? area * 1.05 : area;
  const message = area
    ? `Hello Midrift, I would like a price for ${product}. Area: about ${fmt(total)} m² (${fmt(parse(length))} m × ${fmt(parse(width))} m${cuts ? ", including 5% for cuts" : ""}). Site location: …`
    : `Hello Midrift, I would like a price for ${product}. Area: … m². Site location: …`;

  const inputCls =
    "h-12 w-full rounded-[4px] border border-hairline bg-background px-3 text-[16px] tabular-nums outline-none focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink/30";

  return (
    <div className="rounded-[4px] border border-hairline bg-card p-4 sm:p-5">
      <h3 className="font-display text-lg font-extrabold leading-tight">Work out your area</h3>
      <p className="mt-1 text-[14px] text-muted-foreground">Measure the paved area in metres. We confirm the number of pieces with your quote.</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label htmlFor={ids.l} className="mb-1.5 block text-[14px] font-semibold">
            Length (m)
          </label>
          <input
            id={ids.l}
            inputMode="decimal"
            autoComplete="off"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={ids.w} className="mb-1.5 block text-[14px] font-semibold">
            Width (m)
          </label>
          <input
            id={ids.w}
            inputMode="decimal"
            autoComplete="off"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
            className={inputCls}
          />
        </div>
      </div>
      <label htmlFor={ids.cuts} className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 text-[15px]">
        <input
          id={ids.cuts}
          type="checkbox"
          checked={cuts}
          onChange={(e) => setCuts(e.target.checked)}
          className="size-5 accent-[var(--ink)]"
        />
        Add 5% for cuts at edges and curves
      </label>
      <p id={ids.out} aria-live="polite" className="mt-2 text-[15px]">
        {area ? (
          <>
            About <strong className="font-display text-2xl font-extrabold tabular-nums">{fmt(total)} m²</strong>
          </>
        ) : (
          <span className="text-muted-foreground">Enter length and width to see the area.</span>
        )}
      </p>
      <WhatsAppPriceLink
        message={message}
        context={product}
        label={area ? "Send this area on WhatsApp" : "Get my price on WhatsApp"}
        size="sm"
        className="mt-4 w-full"
      />
      {area > 0 && (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => openQuote({ product, quantity: String(Math.round(total * 100) / 100), unit: "square metres" })}
          className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-md border border-ink/80 px-4 text-[15px] font-semibold transition-colors hover:bg-ink hover:text-ink-foreground"
        >
          Add this area to a written quote
        </button>
      )}
    </div>
  );
}
