import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { QuoteDialog } from "./QuoteDialog";
import { track } from "@/lib/analytics";
import type { quantityUnits } from "@/lib/quote-shared";

/**
 * Optional answers to pre-fill in the quote form (e.g. from the home
 * QuoteStarter or a quantity calculator). Fields given here win over an
 * unsent draft; everything else in the draft is kept.
 */
export type QuotePrefill = {
  quantity?: string | undefined;
  unit?: (typeof quantityUnits)[number] | undefined;
  locationText?: string | undefined;
  deliveryMode?: "delivery" | "collection" | undefined;
  timeframe?: string | undefined;
  notes?: string | undefined;
};

export type OpenQuoteOptions = {
  product?: string | undefined;
  sourcePage?: string | undefined;
  /** Preferred way to pass pre-filled answers. */
  prefill?: QuotePrefill | undefined;
} & QuotePrefill; // top-level prefill fields are accepted too, for convenience

type QuoteState = {
  open: boolean;
  product?: string | undefined;
  sourcePage?: string | undefined;
  prefill?: QuotePrefill | undefined;
};

const QuoteContext = createContext<{ openQuote: (o?: OpenQuoteOptions) => void }>({
  openQuote: () => {},
});

const prefillKeys = [
  "quantity",
  "unit",
  "locationText",
  "deliveryMode",
  "timeframe",
  "notes",
] as const;

function collectPrefill(o: OpenQuoteOptions): QuotePrefill | undefined {
  const merged: Record<string, string> = {};
  for (const key of prefillKeys) {
    const value = o.prefill?.[key] ?? o[key];
    if (typeof value === "string" && value.trim()) merged[key] = value.trim();
  }
  return Object.keys(merged).length ? (merged as QuotePrefill) : undefined;
}

/** Single, centralized lead-capture flow for every "Get a quote" CTA on the site. */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<QuoteState>({ open: false });

  const openQuote = useCallback((o: OpenQuoteOptions = {}) => {
    const sourcePage =
      o.sourcePage ?? (typeof window !== "undefined" ? window.location.pathname : "unknown");
    track("quote_cta_clicked", { source_page: sourcePage, product: o.product ?? "none" });
    setState({ open: true, product: o.product, sourcePage, prefill: collectPrefill(o) });
  }, []);

  const close = useCallback(() => setState({ open: false }), []);
  const value = useMemo(() => ({ openQuote }), [openQuote]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <QuoteDialog
        open={state.open}
        product={state.product}
        sourcePage={state.sourcePage}
        prefill={state.prefill}
        onClose={close}
      />
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  return useContext(QuoteContext);
}
