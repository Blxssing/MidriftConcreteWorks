import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import kenhaMarkers from "@/assets/kenha-markers.jpg.asset.json";
import { cn } from "@/lib/utils";
import { Eyebrow, Heading, Wrap, arrowLink, sectionY } from "./shared";

/** copy.md 4.1 "What Midrift does" (six items, tightened text). */
const capabilities = [
  { code: "01", title: "Manufacturing", body: "Controlled mixing, moulding and compaction for units that match, batch after batch." },
  { code: "02", title: "One supplier", body: "Paving, blocks, ventilation blocks, civil units and ready-mix on one order." },
  { code: "03", title: "Technical help", body: "Advice on the right product, quantity and use from our engineer and sales team." },
  { code: "04", title: "Project supply", body: "Production runs scheduled against your construction programme." },
  { code: "05", title: "Custom moulds", body: "Units made to your drawing when the standard range doesn't fit." },
  { code: "06", title: "Delivery", body: "Loading, trucking and scheduled delivery to your site, or collect from the yard." },
];

export function WhatWeDo({ className }: { className?: string }) {
  return (
    <section id="what-we-do" aria-labelledby="home-wwd-title" className={cn("scroll-mt-32", sectionY, className)}>
      <Wrap>
        <Heading id="home-wwd-title" eyebrow="What we do" title="We make it, we load it, we deliver it." />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {capabilities.map((c) => (
            <li key={c.code} className="rounded-xl bg-concrete p-5 lg:p-6">
              <span className="font-mono text-[13px] font-medium text-muted-foreground">{c.code}</span>
              <h3 className="mt-1 font-display text-xl font-bold leading-tight">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{c.body}</p>
            </li>
          ))}
        </ul>

        <div id="quality" className="mt-14 grid scroll-mt-32 items-center gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-14">
          <figure className="overflow-hidden rounded-2xl bg-concrete">
            <img
              src={kenhaMarkers.url}
              alt="Road reserve boundary markers cast at the Midrift yard in Nakuru"
              loading="lazy"
              decoding="async"
              className="aspect-4/3 w-full object-cover"
            />
          </figure>
          <div>
            <Eyebrow>Quality & manufacturing</Eyebrow>
            <h2 className="display-2 mt-3 text-balance">Strength is a process, not a claim.</h2>
            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-muted-foreground">
              Every unit goes through the same eight stages: raw materials, mixing, moulding, compaction, curing,
              quality checks, storage and loading. We don't publish numbers we haven't confirmed. Ask for the
              specification and we put it in writing with your quote.
            </p>
            <Link to="/quality" className={cn(arrowLink, "mt-4")}>
              See how we make it <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
