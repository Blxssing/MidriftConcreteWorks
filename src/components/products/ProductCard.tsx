import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { photoAlt } from "@/data/products";
import { priceMessage } from "./links";
import { WhatsAppPriceLink, WrittenQuoteButton } from "./ProductCtas";

export type ProductCardData = {
  slug: string;
  name: string;
  summary: string;
  category: string;
  categoryName?: string;
  image?: string | undefined;
  imageNote?: string | undefined;
  applications: string[];
};

/**
 * Listing card: full-colour photo, family label, name, summary, up to three
 * "used for" chips taken from the product data, and two actions.
 * One column on phones, two on tablets, three or four on desktop (set by the grid).
 */
export function ProductCard({
  product,
  showFamily = false,
  headingLevel = "h3",
  compact = false,
}: {
  product: ProductCardData;
  showFamily?: boolean;
  headingLevel?: "h2" | "h3";
  compact?: boolean;
}) {
  const Heading = headingLevel;
  const chips = product.applications.slice(0, 3);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-hairline bg-card">
      <Link
        to="/products/$category/$product"
        params={{ category: product.category, product: product.slug }}
        className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
      >
        <div className="aspect-4/3 overflow-hidden bg-concrete">
          {product.image ? (
            <img
              src={product.image}
              alt={photoAlt(product.name, product.imageNote)}
              loading="lazy"
              decoding="async"
              width={800}
              height={600}
              className="size-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-5">
          {showFamily && product.categoryName ? (
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {product.categoryName}
            </p>
          ) : null}
          <Heading className={cn("font-display text-xl font-extrabold leading-tight", showFamily && "mt-1.5")}>
            {product.name}
          </Heading>
          {!compact && <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{product.summary}</p>}
          {chips.length > 0 && !compact ? (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Used for">
              {chips.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-hairline bg-background px-2.5 py-1 text-[12px] font-medium text-foreground/80"
                >
                  {c}
                </li>
              ))}
            </ul>
          ) : null}
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-semibold text-accent-ink group-hover:underline">
            View details <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
      <div className="grid gap-2 border-t border-hairline p-4">
        <WhatsAppPriceLink message={priceMessage(product.name)} context={product.name} size="sm" />
        <WrittenQuoteButton product={product.name} size="sm" />
      </div>
    </article>
  );
}
