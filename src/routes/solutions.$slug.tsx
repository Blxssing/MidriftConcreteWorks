import type { ReactNode } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, FileText, MessageCircle } from "lucide-react";
import { getSolution, solutions } from "@/data/solutions";
import { getCategory } from "@/data/products";
import { site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { Container, Section } from "@/components/site/primitives";

const SITE = "https://midriftconcreteworks.com";

/** Opening line of the pre-filled WhatsApp message for each buyer group. */
const opener: Record<string, string> = {
  contractors: "Hello Midrift, I'm a contractor and need precast supply for a project.",
  "real-estate-developers": "Hello Midrift, I'm a developer and would like to discuss a supply plan for my development.",
  "hardware-distributors": "Hello Midrift, I run a hardware store and would like wholesale pricing.",
  "government-infrastructure": "Hello Midrift, I would like supply information for an infrastructure project.",
  "architects-quantity-surveyors": "Hello Midrift, I'm specifying precast products and have a technical question.",
  "home-builders": "Hello Midrift, I'm building my home and need a price.",
};

const messageFor = (slug: string, name: string) =>
  `${opener[slug] ?? `Hello Midrift, I would like to talk about supply for ${name.toLowerCase()}.`}\nProducts:\nQuantity:\nSite location:`;

const heroImageFor = (slug: string) => {
  const s = getSolution(slug);
  const first = s?.products.map((p) => getCategory(p.category)?.image).find(Boolean);
  return first;
};

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const solution = getSolution(params.slug);
    if (!solution) throw notFound();
    return {
      name: solution.name,
      metaTitle: solution.metaTitle,
      metaDescription: solution.metaDescription,
      image: heroImageFor(params.slug) ?? "/og-home.jpg",
    };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Page not found | Midrift" }, { name: "robots", content: "noindex" }] };
    }
    const path = `/solutions/${params.slug}`;
    return {
      ...seo(path, loaderData.metaTitle, loaderData.metaDescription, loaderData.image),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: "Who we supply", item: `${SITE}/solutions` },
              { "@type": "ListItem", position: 3, name: loaderData.name, item: `${SITE}${path}` },
            ],
          }),
        },
      ],
    };
  },
  component: SolutionPage,
});

function SolutionPage() {
  const { slug } = Route.useParams();
  const s = getSolution(slug)!;
  const PATH = `/solutions/${slug}`;
  const others = solutions.filter((x) => x.slug !== slug);
  const message = messageFor(slug, s.name);
  const image = heroImageFor(slug);

  return (
    <>
      <Hero
        eyebrow={`Who we supply · ${s.name}`}
        title={s.h1}
        lead={s.headline}
        image={image}
        imageAlt={`Precast concrete for ${s.name.toLowerCase()}, made at the Midrift yard in Nakuru`}
        path={PATH}
      >
        <QuoteButton path={PATH} label={s.cta} product={`${s.name} supply`} />
        <WaLink zone="solution-hero" message={message} label="Talk to sales on WhatsApp" />
      </Hero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="eyebrow">What you need</h2>
            <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
              {s.needs.map((n) => (
                <li key={n} className="py-4 text-[16px] leading-relaxed">
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">How Midrift helps</h2>
            <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
              {s.howWeHelp.map((h) => (
                <li key={h} className="flex items-start gap-3 py-4 text-[16px] leading-relaxed">
                  <Check className="mt-1 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="bg-concrete">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="eyebrow">Relevant products</h2>
            <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
              {s.products.map((p) => {
                const cat = getCategory(p.category);
                return (
                  <li key={p.label}>
                    <Link
                      to="/products/$category"
                      params={{ category: p.category }}
                      className="group flex min-h-16 items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <span>
                        <span className="block font-display text-lg font-bold tracking-tight group-hover:text-accent-ink">
                          {p.label}
                        </span>
                        {cat && <span className="text-sm text-muted-foreground">{cat.name}</span>}
                      </span>
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">Relevant services</h2>
            <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
              {s.services.map((x) => (
                <li key={x} className="py-4 font-display text-lg font-bold tracking-tight">
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
              <Link to="/bulk-wholesale" className="inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4">
                Bulk and trade supply
              </Link>
              <Link to="/delivery" className="inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4">
                Delivery and collection
              </Link>
              <Link to="/projects" className="inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4">
                Projects we've supplied
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <EndBand title={`${s.cta}.`} lead="Send the products, quantities and site location. We reply with a written quotation.">
        <QuoteButton path={PATH} label={s.cta} product={`${s.name} supply`} />
        <WaLink zone="solution-end" message={message} label="Talk to sales on WhatsApp" />
      </EndBand>

      <Section>
        <h2 className="eyebrow">Other buyer groups</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                to="/solutions/$slug"
                params={{ slug: o.slug }}
                className="inline-flex min-h-11 items-center rounded-[4px] border border-hairline px-4 text-[15px] font-semibold transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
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
  label = "Get a price on WhatsApp",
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
  label = "Request a written quote",
  product,
  light,
  outline,
  path,
}: {
  label?: ReactNode;
  product?: string;
  light?: boolean;
  outline?: boolean;
  path: string;
}) {
  const { openQuote } = useQuote();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openQuote({ sourcePage: path, ...(product ? { product } : {}) })}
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
  path,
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
  path: string;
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
                onClick={() => track("call_clicked", { zone: "hero", source_page: path })}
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
