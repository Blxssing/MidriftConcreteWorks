import { Link } from "@tanstack/react-router";
import { ArrowRight, BrickWall, ChevronDown, Hexagon, Layers, Route as RouteIcon, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCategory } from "@/data/products";
import { WhatsAppButton, Wrap, arrowLink, productMessage } from "./shared";

type Tile = {
  slug: string;
  icon: LucideIcon;
  use: string;
  items: string;
  highlight?: boolean;
};

/** Mapping from copy.md 4.1 "Start with what you're building"; cabro is the flagship. */
const tiles: Tile[] = [
  { slug: "cabro", icon: Hexagon, use: "Driveways, compounds and estate roads", items: "14 cabro profiles, plus kerbs to finish the edge.", highlight: true },
  { slug: "concrete-blocks", icon: BrickWall, use: "Walls and fencing", items: "Hollow, solid and interlocking blocks, concrete posts." },
  { slug: "t-beam", icon: Layers, use: "Suspended floors and slabs", items: "T-beams with hollow pot blocks, filler blocks and waffle units." },
  { slug: "road-concrete", icon: RouteIcon, use: "Drainage and access roads", items: "Culverts (300, 600, 900mm), shallow drains, road kerbs." },
];

export function CategoryTiles() {
  const data = tiles.flatMap((t) => {
    const c = getCategory(t.slug);
    return c ? [{ ...t, name: c.name, intro: c.intro }] : [];
  });

  return (
    <section aria-labelledby="home-tiles-title" className="relative z-10 bg-background lg:bg-transparent">
      <Wrap className="pb-4 pt-8 sm:pt-10 lg:-mt-12 lg:pt-0">
        <h2 id="home-tiles-title" className="sr-only">
          Main product families
        </h2>

        {/* Phone: accordion */}
        <ul className="divide-y divide-hairline overflow-hidden rounded-[4px] border border-hairline sm:hidden">
          {data.map((t) => (
            <li key={t.slug}>
              <details className="group" open={t.highlight}>
                <summary
                  className={cn(
                    "flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground [&::-webkit-details-marker]:hidden",
                    t.highlight ? "bg-accent text-accent-foreground" : "bg-card",
                  )}
                >
                  <t.icon className="size-6 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold leading-tight">{t.name}</span>
                    <span className={cn("block text-sm", t.highlight ? "text-accent-foreground/85" : "text-muted-foreground")}>
                      {t.use}
                    </span>
                  </span>
                  <ChevronDown
                    className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </summary>
                <div className="space-y-3 bg-card px-4 pb-5 pt-3">
                  <p className="text-[15px] leading-relaxed">{t.intro}</p>
                  <p className="text-sm text-muted-foreground">{t.items}</p>
                  <div className="flex flex-col gap-2">
                    <Link to="/products/$category" params={{ category: t.slug }} className={arrowLink}>
                      See the {t.name.toLowerCase()} range <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <WhatsAppButton
                      message={productMessage(t.name)}
                      label={`Price ${t.name.toLowerCase()} on WhatsApp`}
                      zone={`home-tile-${t.slug}`}
                      className="w-full"
                    />
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>

        {/* Tablet 2×2, desktop 4-up row */}
        <ul className="hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {data.map((t) => (
            <li key={t.slug}>
              <Link
                to="/products/$category"
                params={{ category: t.slug }}
                className={cn(
                  "group flex h-full flex-col rounded-[4px] border p-5 shadow-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground lg:p-6",
                  t.highlight
                    ? "border-accent bg-accent text-accent-foreground hover:brightness-105"
                    : "border-hairline bg-card hover:border-foreground/40",
                )}
              >
                <span className="flex items-start justify-between gap-3">
                  <t.icon className="size-7" aria-hidden="true" />
                  <ArrowRight
                    className="size-5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-6 font-display text-xl font-bold leading-tight lg:text-2xl">{t.name}</span>
                <span className={cn("mt-1 text-[15px] font-medium", t.highlight ? "" : "text-foreground")}>{t.use}</span>
                <span className={cn("mt-2 text-sm leading-relaxed", t.highlight ? "text-accent-foreground/85" : "text-muted-foreground")}>
                  {t.items}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
