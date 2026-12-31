import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, MessageCircle } from "lucide-react";
import { solutions } from "@/data/solutions";
import { site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { Container, Section } from "@/components/site/primitives";
import manufacturingImgAsset from "@/assets/project-IMG-20260828-WA0005.jpg.asset.json";

const manufacturingImg = manufacturingImgAsset.url;

const SITE = "https://midriftconcreteworks.com";
const PATH = "/solutions";
const TITLE = "Who We Supply: Builders to County Projects | Midrift";
const DESCRIPTION =
  "Precast supply for home builders, contractors, developers, hardware stores, county projects, architects and QSs. See how we work with each.";
const WA_MESSAGE = "Hello Midrift, I would like to talk to sales about supply for my project.\nProducts:\nSite location:";

export const Route = createFileRoute("/solutions/")({
  head: () => seo(PATH, TITLE, DESCRIPTION, manufacturingImg),
  component: SolutionsIndex,
});

function SolutionsIndex() {
  return (
    <>
      <Hero
        eyebrow="Who we serve"
        title="Who we supply"
        lead="Home builders, contractors, developers, hardware stores, county projects and design consultants. Here is how we work with each."
        image={manufacturingImg}
        imageAlt="A paved pedestrian walkway in Nakuru County"
      >
        <WaLink zone="solutions-hero" message={WA_MESSAGE} label="Talk to sales on WhatsApp" />
        <QuoteButton outline />
      </Hero>

      <Section>
        <ul className="grid gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <li key={s.slug} className="bg-background">
              <Link
                to="/solutions/$slug"
                params={{ slug: s.slug }}
                className="group flex h-full flex-col p-6 transition-colors hover:bg-concrete focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink md:p-8"
              >
                <span className="font-mono text-[13px] text-muted-foreground">{s.code}</span>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight">{s.name}</h2>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">{s.headline}</p>
                <span className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-accent-ink">
                  {s.cta}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <EndBand
        title="Not sure where you fit?"
        lead="Tell us what you're building, the products and your site location. We reply with a written quotation."
      >
        <WaLink zone="solutions-end" message={WA_MESSAGE} />
        <QuoteButton outline />
      </EndBand>
    </>
  );
}

/* ---------- page kit (local: shared primitives are owned by another file) ---------- */

function seo(path: string, title: string, description: string, image = "/og-home.jpg") {
  const url = `${SITE}${path}`;
  const img = /^https?:/.test(image) ? image : `${SITE}${image}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: img },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] px-5 py-3 text-[15px] font-semibold leading-tight transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100";
const btn = {
  wa: `${base} bg-whatsapp text-whatsapp-foreground hover:brightness-95 focus-visible:outline-accent`,
  quote: `${base} bg-accent text-accent-foreground hover:brightness-95 focus-visible:outline-accent`,
  lineDark: `${base} border border-ink-foreground/40 text-ink-foreground hover:bg-ink-foreground/10 focus-visible:outline-accent`,
  waLight: `${base} bg-whatsapp text-whatsapp-foreground hover:brightness-95 focus-visible:outline-ink`,
  quoteLight: `${base} bg-accent text-accent-foreground hover:brightness-95 focus-visible:outline-ink`,
  line: `${base} border border-hairline bg-background px-3 text-foreground hover:border-foreground focus-visible:outline-ink`,
};

/** Real WhatsApp link (wa.me, main sales line) with a pre-filled message. */
function WaLink({
  message,
  label = "Get my price on WhatsApp",
  zone,
  light,
  href,
}: {
  message: string;
  label?: ReactNode;
  zone: string;
  light?: boolean;
  /** Override for a different WhatsApp target (e.g. the engineer's line). */
  href?: string;
}) {
  return (
    <a
      href={href ?? whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-zone={zone}
      onClick={() => track("whatsapp_clicked", { zone })}
      className={light ? btn.waLight : btn.wa}
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
      {label}
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}

/** Opens the shared QuoteDialog (written quotation with a reference number). */
function QuoteButton({
  label = "Get a written quote",
  product,
  light,
  outline,
}: {
  label?: ReactNode;
  product?: string;
  light?: boolean;
  outline?: boolean;
}) {
  const { openQuote } = useQuote();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openQuote({ sourcePage: PATH, ...(product ? { product } : {}) })}
      className={outline ? (light ? btn.line : btn.lineDark) : light ? btn.quoteLight : btn.quote}
    >
      <FileText className="size-5 shrink-0" aria-hidden="true" />
      {label}
    </button>
  );
}

function Hero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  aside,
  callLine = true,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image?: string | undefined;
  imageAlt?: string;
  /** Replaces the image column (e.g. a contact card). */
  aside?: ReactNode;
  callLine?: boolean;
  children: ReactNode;
}) {
  const side = aside ?? (image ? (
    <img
      src={image}
      alt={imageAlt ?? ""}
      fetchPriority="high"
      decoding="async"
      className="aspect-4/3 w-full rounded-[4px] object-cover"
    />
  ) : null);
  return (
    <section className="bg-ink text-ink-foreground">
      <Container
        className={`grid gap-10 py-12 md:py-16 lg:items-center lg:gap-16 lg:py-20 ${
          side ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]" : ""
        }`}
      >
        <div>
          <p className="eyebrow text-accent">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl display-1 text-balance">{title}</h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-foreground/80 md:text-lg">{lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
          {callLine && (
            <p className="mt-5 text-sm text-ink-foreground/75">
              Or call{" "}
              <a
                href={site.phoneHref}
                onClick={() => track("call_clicked", { zone: "hero" })}
                className="inline-flex min-h-11 items-center font-semibold text-ink-foreground underline underline-offset-4"
              >
                {site.phone}
              </a>
            </p>
          )}
        </div>
        {side}
      </Container>
    </section>
  );
}

function EndBand({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section className="bg-ink text-ink-foreground">
      <Container className="flex flex-col gap-8 py-14 lg:flex-row lg:items-end lg:justify-between lg:py-24">
        <div className="max-w-xl">
          <h2 className="display-2">{title}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-foreground/80">{lead}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
      </Container>
    </section>
  );
}
