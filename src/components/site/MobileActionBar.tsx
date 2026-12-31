import { useRouterState } from "@tanstack/react-router";
import { FileText, Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { getCategory, getProduct } from "@/data/products";
import { track } from "@/lib/analytics";
import { useQuote } from "./QuoteProvider";
import { WhatsAppIcon } from "./SocialIcons";

/** What the visitor is looking at, in words, for a pre-filled WhatsApp message. */
export function pageSubject(pathname: string): { subject: string; product?: string } {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "products" && parts[1]) {
    const product = parts[2] ? getProduct(parts[1], parts[2]) : undefined;
    if (product) return { subject: product.name, product: product.name };
    const category = getCategory(parts[1]);
    if (category) return { subject: category.name, product: category.name };
  }
  if (parts[0] === "ready-mix")
    return { subject: "ready-mix concrete", product: "Ready-mix concrete" };
  return { subject: "precast concrete products" };
}

/** Pre-filled WhatsApp link that names the product or page the visitor is on. */
export function pageWhatsAppLink(pathname: string) {
  const { subject } = pageSubject(pathname);
  return whatsappLink(
    `Hello Midrift, I would like a price for ${subject}. Product, quantity and site location:`,
  );
}

/**
 * Sticky bottom action bar for phone and tablet (< 1024px):
 * Call · WhatsApp · Get a quote. Replaces the old floating dock and FAB.
 * Hidden via CSS (styles.css) while the site menu or the quote dialog is open.
 */
export function MobileActionBar() {
  const { openQuote } = useQuote();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { product } = pageSubject(pathname);

  const item =
    "flex h-14 min-w-0 items-center justify-center gap-1.5 rounded-full px-1 text-[15px] font-semibold leading-none transition-[background-color,transform] duration-150 active:scale-[0.98]";

  return (
    <nav
      aria-label="Contact Midrift sales"
      data-cta-zone="mobile-action-bar"
      className="mobile-action-bar raised fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm lg:hidden print:hidden"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-[0.8fr_1.2fr_1.2fr] gap-2 px-2 py-1">
        <a
          href={site.phoneHref}
          onClick={() =>
            track("call_clicked", { placement: "mobile_action_bar", source_page: pathname })
          }
          aria-label={`Call sales on ${site.phone}`}
          className={`${item} border border-input bg-card text-foreground`}
        >
          <Phone className="size-5 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={pageWhatsAppLink(pathname)}
          target="_blank"
          rel="noreferrer"
          onClick={() =>
            track("whatsapp_sales_clicked", {
              placement: "mobile_action_bar",
              source_page: pathname,
            })
          }
          aria-label="WhatsApp sales (opens WhatsApp)"
          className={`${item} wa-btn`}
        >
          <WhatsAppIcon />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openQuote(product ? { product } : {})}
          className={`${item} bg-accent font-bold text-accent-foreground`}
        >
          <FileText className="size-5 shrink-0" aria-hidden="true" />
          <span className="truncate">Get a quote</span>
        </button>
      </div>
    </nav>
  );
}
