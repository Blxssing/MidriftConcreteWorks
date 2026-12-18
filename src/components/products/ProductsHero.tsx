import type { ReactNode } from "react";
import { Container } from "@/components/site/primitives";

/**
 * Listing / family / catalogue hero: copy on an ink block, full-colour photo
 * beside it (below it on phones). The photo is the likely LCP element, so it
 * loads eagerly with high fetch priority and has no motion.
 */
export function ProductsHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  actions,
  footnote,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  lead?: string | undefined;
  image?: string | undefined;
  imageAlt?: string | undefined;
  actions?: ReactNode;
  footnote?: ReactNode;
  breadcrumb?: ReactNode;
}) {
  return (
    <section className="bg-ink text-ink-foreground">
      <Container className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14 lg:py-20">
        <div>
          {breadcrumb}
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-accent">{eyebrow}</p>
          <h1 className="mt-4 font-display text-[2.25rem] font-extrabold uppercase leading-[0.98] tracking-[-0.01em] sm:text-[3.25rem] lg:text-[4.25rem]">
            {title}
          </h1>
          {lead ? (
            <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.5] text-ink-foreground/85 sm:text-lg">{lead}</p>
          ) : null}
          {actions ? <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div> : null}
          {footnote ? <div className="mt-3">{footnote}</div> : null}
        </div>
        {image ? (
          <div className="overflow-hidden rounded-[4px] bg-ink-foreground/5">
            <img
              src={image}
              alt={imageAlt ?? ""}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={1200}
              height={900}
              className="aspect-4/3 w-full object-cover"
            />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
