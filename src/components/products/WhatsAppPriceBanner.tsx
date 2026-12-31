import { ShoppingBag } from "lucide-react";
import { site } from "@/data/site";
import { WhatsAppPriceLink, WrittenQuoteButton } from "./ProductCtas";

/** "Know what you need?" band with a direct WhatsApp link and the written-quote form. */
export function WhatsAppPriceBanner({
  title = "Know what you need? Get my price on WhatsApp.",
  lead = "Send the product, quantity and delivery town.",
  message,
  context,
  product,
  showCatalogue = true,
}: {
  title?: string;
  lead?: string;
  message: string;
  context: string;
  product?: string;
  showCatalogue?: boolean;
}) {
  return (
    <div className="flex flex-col gap-5 rounded-[4px] border border-hairline bg-concrete p-5 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-xl">
        <h2 className="font-display text-2xl font-extrabold leading-tight">{title}</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{lead}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <WhatsAppPriceLink message={message} context={context} />
        <WrittenQuoteButton {...(product ? { product } : {})} />
        {showCatalogue ? (
          <a
            href={site.whatsappCatalog}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] px-4 py-3 text-[15px] font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <ShoppingBag className="size-[18px]" aria-hidden="true" /> WhatsApp catalogue
          </a>
        ) : null}
      </div>
    </div>
  );
}
