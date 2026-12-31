import type { ReactNode } from "react";
import { MessageCircle, FileText, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";

/** Home page container: 1280px max, phone/tablet/desktop gutters. */
export function Wrap({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[80rem] px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

/** Section spacing per breakpoint: 56 / 72 / 104 px. */
export const sectionY = "py-14 sm:py-[72px] lg:py-[104px]";

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  // Kev's rule: no eyebrow labels above headings.
  void children; void className;
  return null;
}

export function Heading({
  eyebrow,
  title,
  lead,
  id,
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="display-2 mt-3 text-balance">
        {title}
      </h2>
      {lead && (
        <p
          className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-muted-foreground sm:text-lg"
        >
          {lead}
        </p>
      )}
    </div>
  );
}

const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold transition-[transform,background-color,filter] duration-150 active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

/** Real WhatsApp link (wa.me) with a pre-filled message. Never opens the form. */
export function WhatsAppButton({
  message,
  label = "Get my price on WhatsApp",
  zone,
  className,
}: {
  message: string;
  label?: string;
  zone: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-zone={zone}
      onClick={() => track("whatsapp_clicked", { source_page: "/", zone })}
      className={cn(
        btnBase,
        "bg-whatsapp text-white hover:brightness-95",
        className,
      )}
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
      {label}
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}

/** Opens the shared QuoteDialog (written quotation with a reference number). */
export function QuoteButton({
  label = "Get a written quote",
  product,
  zone,
  variant = "outline",
  className,
}: {
  label?: string;
  product?: string;
  zone: string;
  variant?: "amber" | "outline" | "ink";
  className?: string;
}) {
  const { openQuote } = useQuote();
  return (
    <button
      type="button"
      data-cta-zone={zone}
      aria-haspopup="dialog"
      onClick={() => openQuote({ sourcePage: "/", ...(product ? { product } : {}) })}
      className={cn(
        btnBase,
        variant === "amber" && "bg-accent text-accent-foreground hover:brightness-105",
        variant === "ink" && "bg-ink text-ink-foreground hover:bg-ink/90",
        variant === "outline" &&
          "border border-foreground/25 bg-card text-foreground hover:border-foreground",
        className,
      )}
    >
      <FileText className="size-5 shrink-0" aria-hidden="true" />
      {label}
    </button>
  );
}

/** "Or call 0791 502 707" text link to the main sales line. */
export function CallLink({ className, prefix = "Or call" }: { className?: string; prefix?: string }) {
  return (
    <a
      href={site.phoneHref}
      onClick={() => track("call_clicked", { source_page: "/" })}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 text-[15px] font-medium underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
        className,
      )}
    >
      <Phone className="size-4" aria-hidden="true" />
      {prefix} {site.phone}
    </a>
  );
}

/** Text link with an arrow, used for "See the range →" style links. */
export const arrowLink =
  "inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-foreground underline decoration-hairline decoration-2 underline-offset-[6px] transition-colors hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export const homeMessage =
  "Hello Midrift, I'd like a price.\nProduct:\nQuantity:\nSite location:\nDelivery or collection:";

export const productMessage = (product: string) =>
  `Hello Midrift, I'd like a price for ${product}.\nQuantity:\nSite location:\nDelivery or collection:`;
