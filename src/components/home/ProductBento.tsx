import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { categories } from "@/data/products";
import { Heading, Wrap, arrowLink, sectionY } from "./shared";

const order = [
  "cabro",
  "t-beam",
  "concrete-blocks",
  "paving-slabs",
  "ventilation-blocks",
  "road-concrete",
  "building-infrastructure",
  "custom-precast",
];

/** Desktop bento: cabro 2×2, road works 2×1, the rest 1×1 (fills a 4-column grid with no gaps). */
const span: Record<string, string> = {
  cabro: "lg:col-span-2 lg:row-span-2",
  "road-concrete": "lg:col-span-2",
};

export function ProductBento() {
  const list = order.flatMap((slug) => categories.filter((c) => c.slug === slug));
  const total = categories.reduce((n, c) => n + c.products.length, 0);

  return (
    <section id="products" aria-labelledby="home-products-title" className={cn("scroll-mt-32", sectionY)}>
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <Heading
            id="home-products-title"
            eyebrow="Product range"
            title="Eight product families. One yard."
            lead="Everything is cast in our own yard, so quality, quantity and loading stay under one roof."
          />
          <Link to="/products" className={arrowLink}>
            View all {total > 0 ? `${total} ` : ""}products <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:gap-5 lg:auto-rows-[220px] lg:grid-cols-4 xl:auto-rows-[250px]">
          {list.map((c) => (
            <li key={c.slug} className={cn("min-w-0", span[c.slug])}>
              <Link
                to="/products/$category"
                params={{ category: c.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-hairline bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <span className="relative block aspect-4/3 overflow-hidden bg-concrete lg:aspect-auto lg:min-h-0 lg:flex-1">
                  {c.image && (
                    <img
                      src={c.image}
                      alt={`${c.name} from Midrift Concrete Works, Nakuru`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover transition-transform duration-400 ease-out motion-reduce:transition-none pointer-fine:group-hover:scale-[1.03]"
                    />
                  )}
                </span>
                <span className="flex items-center justify-between gap-2 border-t border-hairline px-4 py-3.5 sm:px-5">
                  <span className="min-w-0">
                    <span className="block font-display text-[15px] font-bold leading-tight sm:text-lg">{c.name}</span>
                    {c.products.length > 0 && (
                      <span className="mt-0.5 block text-xs text-muted-foreground sm:text-sm">
                        {c.products.length} products
                      </span>
                    )}
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
