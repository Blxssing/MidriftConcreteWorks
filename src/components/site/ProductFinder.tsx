import { useId, useMemo } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowRight, Search, X } from "lucide-react";
import { categories, photoAlt } from "@/data/products";
import { ProductCard, type ProductCardData } from "@/components/products/ProductCard";
import { WhatsAppPriceLink, WrittenQuoteButton } from "@/components/products/ProductCtas";
import { familyMessage } from "@/components/products/links";

type Row = ProductCardData & { categoryName: string };

const allRows: Row[] = categories.flatMap((c) =>
  c.products.map((p) => ({
    slug: p.slug,
    name: p.name,
    summary: p.summary,
    category: c.slug,
    categoryName: c.name,
    applications: p.applications,
    image: p.image,
    imageNote: p.photoSlots[0]?.note,
  })),
);

const allApplications = Array.from(new Set(allRows.flatMap((p) => p.applications))).sort((a, b) =>
  a.localeCompare(b),
);

const gridCls = "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4";

const fieldCls =
  "h-12 w-full rounded-[4px] border border-hairline bg-background px-3 text-[16px] text-foreground outline-none focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink/30";

/** Search, filter and browse all products. State lives in the URL (?q=&family=&use=). */
export function ProductFinder() {
  const navigate = useNavigate({ from: "/products/" });
  const search = useSearch({ from: "/products/" });
  const q = search.q ?? "";
  const family = search.family ?? "";
  const application = search.use ?? "";
  const ids = { q: useId(), family: useId(), use: useId(), count: useId() };

  const update = (patch: { q?: string; family?: string; use?: string }) => {
    const merged = { q, family, use: application, ...patch };
    const next: Record<string, string> = {};
    if (merged.q) next["q"] = merged.q;
    if (merged.family) next["family"] = merged.family;
    if (merged.use) next["use"] = merged.use;
    void navigate({ search: next, replace: true, resetScroll: false });
  };

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return allRows.filter((p) => {
      if (family && p.category !== family) return false;
      if (application && !p.applications.includes(application)) return false;
      if (!term) return true;
      return (
        p.name.toLowerCase().includes(term) ||
        p.summary.toLowerCase().includes(term) ||
        p.categoryName.toLowerCase().includes(term) ||
        p.applications.some((a) => a.toLowerCase().includes(term))
      );
    });
  }, [q, family, application]);

  const active = !!(q || family || application);
  const selectedFamily = categories.find((c) => c.slug === family);

  return (
    <div id="find-a-product">
      <form
        role="search"
        aria-label="Find a product"
        onSubmit={(e) => e.preventDefault()}
        className="rounded-[4px] border border-hairline bg-card p-4 sm:p-5"
      >
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr] lg:items-end">
          <div>
            <label htmlFor={ids.q} className="mb-1.5 block text-[14px] font-semibold">
              Search products
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id={ids.q}
                type="search"
                value={q}
                onChange={(e) => update({ q: e.target.value })}
                placeholder="e.g. cabro, culvert, driveway"
                aria-describedby={ids.count}
                className={`${fieldCls} pl-10`}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:contents">
            <div>
              <label htmlFor={ids.family} className="mb-1.5 block text-[14px] font-semibold">
                Family
              </label>
              <select
                id={ids.family}
                value={family}
                onChange={(e) => update({ family: e.target.value })}
                className={fieldCls}
              >
                <option value="">All families</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={ids.use} className="mb-1.5 block text-[14px] font-semibold">
                Used for
              </label>
              <select
                id={ids.use}
                value={application}
                onChange={(e) => update({ use: e.target.value })}
                className={fieldCls}
              >
                <option value="">Any use</option>
                {allApplications.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="mt-3 flex min-h-11 flex-wrap items-center justify-between gap-2">
          <p id={ids.count} className="text-[14px] text-muted-foreground" aria-live="polite">
            {active
              ? `${results.length} product${results.length === 1 ? "" : "s"} match`
              : `${allRows.length} products in ${categories.length} families`}
          </p>
          {active ? (
            <button
              type="button"
              onClick={() => update({ q: "", family: "", use: "" })}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] px-2 text-[14px] font-semibold text-accent-ink hover:underline focus-visible:outline-2 focus-visible:outline-ink"
            >
              <X className="size-4" aria-hidden="true" /> Clear filters
            </button>
          ) : null}
        </div>
      </form>

      {active ? (
        <div className="mt-6">
          {results.length === 0 ? (
            <EmptyResults familyName={selectedFamily?.name} />
          ) : (
            <ul className={gridCls}>
              {results.map((p) => (
                <li key={`${p.category}-${p.slug}`}>
                  <ProductCard product={p} showFamily />
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <FamilyGroups />
      )}
    </div>
  );
}

function EmptyResults({ familyName }: { familyName?: string | undefined }) {
  const name = familyName ?? "precast concrete";
  return (
    <div className="rounded-[4px] border border-hairline bg-concrete p-5 sm:p-7">
      <p className="max-w-[60ch] text-[16px] leading-relaxed">
        {familyName
          ? `Sizes for ${familyName} are quoted to your project. Send your drawing or requirement on WhatsApp and we confirm options, quantity and delivery.`
          : "Nothing matches that yet. We also make precast to your drawing. Send your requirement on WhatsApp and we confirm options, quantity and delivery."}
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <WhatsAppPriceLink message={familyMessage(name)} context={name} />
        <WrittenQuoteButton {...(familyName ? { product: familyName } : {})} />
      </div>
    </div>
  );
}

/** Default view: every family with its products, so nothing is hidden behind a filter. */
function FamilyGroups() {
  return (
    <div className="mt-10 space-y-14 sm:space-y-16">
      {categories.map((c) => {
        const headingId = `family-${c.slug}`;
        return (
          <section key={c.slug} aria-labelledby={headingId}>
            <div className="flex flex-col gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <h2 id={headingId} className="font-display text-[1.75rem] font-extrabold leading-[1.05] sm:text-[2.25rem]">
                  {c.name}
                </h2>
                <p className="mt-2 text-[16px] leading-relaxed text-muted-foreground">{c.intro}</p>
              </div>
              <Link
                to="/products/$category"
                params={{ category: c.slug }}
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[15px] font-semibold text-accent-ink hover:underline focus-visible:outline-2 focus-visible:outline-ink"
              >
                See {c.name} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            {c.products.length > 0 ? (
              <ul className={`mt-6 ${gridCls}`}>
                {c.products.map((p) => (
                  <li key={p.slug}>
                    <ProductCard
                      product={{
                        slug: p.slug,
                        name: p.name,
                        summary: p.summary,
                        category: c.slug,
                        applications: p.applications,
                        image: p.image,
                        imageNote: p.photoSlots[0]?.note,
                      }}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6 grid overflow-hidden rounded-[4px] border border-hairline bg-card md:grid-cols-[1fr_1.2fr]">
                {c.image ? (
                  <img
                    src={c.image}
                    alt={photoAlt(c.name, c.photoSlots[0]?.note)}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={600}
                    className="aspect-4/3 w-full object-cover md:aspect-auto md:h-full"
                  />
                ) : null}
                <div className="flex flex-col justify-center p-5 sm:p-7">
                  <p className="max-w-[60ch] text-[16px] leading-relaxed">
                    Sizes for {c.name} are quoted to your project. Send your drawing or requirement on WhatsApp and we
                    confirm options, quantity and delivery.
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <WhatsAppPriceLink message={familyMessage(c.name)} context={c.name} />
                    <WrittenQuoteButton product={c.name} />
                  </div>
                </div>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
