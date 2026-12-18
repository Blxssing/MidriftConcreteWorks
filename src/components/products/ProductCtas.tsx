import type { ReactNode } from "react";
import { FileText, HardHat, MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { callHref, callLabel, engineer, engineerMessage, salesWhatsApp, whatsappTo } from "./links";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] px-5 py-3 text-[15px] font-semibold leading-tight transition-[filter,background-color,border-color,color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none motion-reduce:active:scale-100";

type Size = "md" | "sm";
const sizeCls = (size: Size) => (size === "sm" ? "min-h-11 px-4 py-2.5 text-[14px]" : "");

/** "Get a price on WhatsApp" — opens WhatsApp straight away with the product written in. */
export function WhatsAppPriceLink({
  message,
  label = "Get a price on WhatsApp",
  context,
  size = "md",
  className,
}: {
  message: string;
  label?: ReactNode;
  /** Product or family name, for analytics. */
  context: string;
  size?: Size;
  className?: string;
}) {
  return (
    <a
      href={salesWhatsApp(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-zone="whatsapp"
      onClick={() => track("whatsapp_sales_clicked", { stage: "direct", product: context })}
      className={cn(base, sizeCls(size), "bg-whatsapp text-whatsapp-foreground hover:brightness-95", className)}
    >
      <MessageCircle className="size-[18px] shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

/** "Request a written quote" — opens the shared QuoteDialog with the product preselected. */
export function WrittenQuoteButton({
  product,
  label = "Request a written quote",
  size = "md",
  tone = "light",
  className,
}: {
  product?: string;
  label?: ReactNode;
  size?: Size;
  tone?: "light" | "dark" | "accent";
  className?: string;
}) {
  const { openQuote } = useQuote();
  return (
    <button
      type="button"
      onClick={() => openQuote(product ? { product } : {})}
      className={cn(
        base,
        sizeCls(size),
        tone === "accent" && "bg-accent text-accent-foreground hover:brightness-95",
        tone === "light" && "border border-ink/80 bg-transparent text-foreground hover:bg-ink hover:text-ink-foreground",
        tone === "dark" &&
          "border border-ink-foreground/60 bg-transparent text-ink-foreground hover:bg-ink-foreground hover:text-ink focus-visible:outline-accent",
        className,
      )}
    >
      <FileText className="size-[18px] shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

/** "Ask our engineer" — WhatsApp to the engineer's direct line with the product pre-filled. */
export function AskEngineerLink({ product, className }: { product: string; className?: string }) {
  if (!engineer) return null;
  return (
    <a
      href={whatsappTo(engineer.whatsapp, engineerMessage(product))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_sales_clicked", { stage: "engineer", product })}
      className={cn(base, "border border-ink/80 text-foreground hover:bg-ink hover:text-ink-foreground", className)}
    >
      <HardHat className="size-[18px] shrink-0" aria-hidden="true" />
      <span>Ask our engineer</span>
    </a>
  );
}

/** Small "Or call 0791 502 707" line under the main buttons. */
export function OrCall({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <p className={cn("text-[15px]", dark ? "text-ink-foreground/80" : "text-muted-foreground", className)}>
      Or call{" "}
      <a
        href={callHref}
        className={cn(
          "inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline",
          dark ? "text-ink-foreground" : "text-foreground",
        )}
      >
        <Phone className="size-4" aria-hidden="true" />
        {callLabel}
      </a>
    </p>
  );
}
