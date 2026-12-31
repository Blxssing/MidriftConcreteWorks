import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Heading, WhatsAppButton, Wrap, sectionY } from "./shared";
import { cn } from "@/lib/utils";

type Row = { title: string; products: string; link: string } & (
  | { to: "/products/$category"; category: string }
  | { to: "/ready-mix"; category?: undefined }
);

/** copy.md 4.1 "Start with what you're building"; every mapping comes from product data. */
const rows: Row[] = [
  { title: "Driveway or compound", products: "Cabro, kerbs", link: "See cabro", to: "/products/$category", category: "cabro" },
  { title: "Walls and fencing", products: "Hollow, solid and interlocking blocks, concrete posts", link: "See blocks", to: "/products/$category", category: "concrete-blocks" },
  { title: "Suspended floor or slab", products: "T-beams, hollow pot blocks, filler blocks, waffle units", link: "See T-beams", to: "/products/$category", category: "t-beam" },
  { title: "Drainage and access roads", products: "Culverts (300, 600, 900mm), shallow drains, road kerbs", link: "See road products", to: "/products/$category", category: "road-concrete" },
  { title: "Finishing touches", products: "Balustrades, wall and pillar coping, window sills, ventilation blocks", link: "See building products", to: "/products/$category", category: "building-infrastructure" },
  { title: "A concrete pour", products: "Ready-mix concrete, C15 to C35 and above", link: "See ready-mix", to: "/ready-mix" },
];

const rowCls =
  "group grid min-h-11 gap-1 px-5 py-4 transition-colors hover:bg-background focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:py-5 lg:px-7";

function RowBody({ r }: { r: Row }) {
  return (
    <>
      <span className="font-display text-lg font-bold leading-tight">{r.title}</span>
      <span className="text-[15px] text-muted-foreground">{r.products}</span>
      <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold underline decoration-hairline decoration-2 underline-offset-[6px] group-hover:decoration-accent">
        {r.link} <ArrowRight className="size-4" aria-hidden="true" />
      </span>
    </>
  );
}

export function BuildingGuide({ className }: { className?: string }) {
  return (
    <section id="guide" aria-labelledby="home-guide-title" className={cn("scroll-mt-32 bg-concrete", sectionY, className)}>
      <Wrap>
        <Heading id="home-guide-title" eyebrow="Not sure what you need?" title="Start with what you're building." />
        <ul className="mt-8 divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-card">
          {rows.map((r) => (
            <li key={r.title}>
              {r.to === "/ready-mix" ? (
                <Link to="/ready-mix" className={rowCls}>
                  <RowBody r={r} />
                </Link>
              ) : (
                <Link to="/products/$category" params={{ category: r.category }} className={rowCls}>
                  <RowBody r={r} />
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[60ch] text-[17px] leading-relaxed">
            Not sure how many? Send your plan or measurements on WhatsApp and we'll help you work out the quantity.
          </p>
          <WhatsAppButton
            message={"Hello Midrift, please help me work out the quantity I need.\nWhat I'm building:\nMeasurements / plan:\nSite location:"}
            label="Send my measurements"
            zone="home-guide"
            className="shrink-0"
          />
        </div>
      </Wrap>
    </section>
  );
}
