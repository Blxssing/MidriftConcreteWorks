import { hasUnconfirmedSpecs, publishedSpecs, type Product } from "@/data/products";
import { AskEngineerLink } from "./ProductCtas";

/**
 * Specifications: only rows with a real value are shown. While the rest are
 * unconfirmed, a plain line and an "Ask our engineer" button take their place.
 */
export function SpecBlock({ product }: { product: Pick<Product, "name" | "specs" | "sizes" | "variants"> }) {
  const rows = publishedSpecs(product);
  const pending = hasUnconfirmedSpecs(product);
  return (
    <div>
      {rows.length > 0 ? (
        <dl className="divide-y divide-hairline border-y border-hairline">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 py-3.5">
              <dt className="text-[13px] font-medium uppercase tracking-[0.04em] text-muted-foreground font-mono">
                {r.label}
              </dt>
              <dd className="text-[16px] font-semibold tabular-nums">{r.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {product.variants.length > 0 ? (
        <div className={rows.length ? "mt-6" : ""}>
          <h3 className="text-[14px] font-semibold">Available as</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <li key={v} className="rounded-full border border-hairline bg-card px-3 py-1.5 text-[14px]">
                {v}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {pending ? (
        <div className="mt-6 rounded-[4px] border border-hairline bg-concrete p-4 sm:p-5">
          <p className="text-[16px] leading-relaxed">
            Sizes, strength and colours for {product.name} are confirmed in writing with your quotation.
          </p>
          <AskEngineerLink product={product.name} className="mt-4 w-full sm:w-auto" />
        </div>
      ) : null}
    </div>
  );
}
