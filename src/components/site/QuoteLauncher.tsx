import { FileText } from "lucide-react";
import { useQuote } from "./QuoteProvider";

/** Contact-page entry into the single shared quotation flow (QuoteDialog). */
export function QuoteLauncher() {
  const { openQuote } = useQuote();
  return (
    <div
      data-cta-zone="quote-form"
      className="self-start rounded-2xl border border-hairline bg-card p-6 md:p-8 lg:p-10"
    >
      <p className="eyebrow text-muted-foreground">Written quote</p>
      <h2 className="display-3 mt-3">Get a written quote</h2>
      <p className="mt-3 text-[15px] text-muted-foreground">
        Tell us what you need. We reply with price, lead time and delivery cost.
      </p>
      <ul className="mt-5 space-y-2 text-[15px] text-muted-foreground">
        <li className="flex gap-2">
          <span aria-hidden="true">–</span> Four details to start: name, phone, product and site
          location
        </li>
        <li className="flex gap-2">
          <span aria-hidden="true">–</span> Put several products in one request
        </li>
        <li className="flex gap-2">
          <span aria-hidden="true">–</span> Send it to sales on WhatsApp or by email, with a
          reference number
        </li>
      </ul>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => openQuote({ sourcePage: "/contact" })}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-accent-foreground transition-[filter,transform] duration-150 hover:brightness-105 active:scale-[0.98] sm:w-auto"
      >
        <FileText className="size-5" aria-hidden="true" /> Get a written quote
      </button>
    </div>
  );
}
