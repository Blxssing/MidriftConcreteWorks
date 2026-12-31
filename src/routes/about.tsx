import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, MessageCircle } from "lucide-react";
import { Container, Section, SectionHead } from "@/components/site/primitives";
import { VisitYard } from "@/components/site/LocationMap";
import heroImgAsset from "@/assets/road-kerbs.jpg.asset.json";
import manufacturingImgAsset from "@/assets/tbeam-1.jpg.asset.json";
import { site, whatsappLink } from "@/data/site";

const heroImg = heroImgAsset.url;

const manufacturingImg = manufacturingImgAsset.url;

const SITE = "https://midriftconcreteworks.com";
const TITLE = "About Midrift Concrete Works, Nakuru";
const DESCRIPTION =
  "Midrift Concrete Works Ltd makes precast concrete and supplies ready-mix from its yard on Old Nairobi Road, Nakuru. Led by Dr Joseph Wanjohi.";
const WA_MESSAGE = "Hello Midrift, I would like to talk to sales about precast concrete for my site.";

export const Route = createFileRoute("/about")({
  head: () => seo("/about", TITLE, DESCRIPTION, heroImg),
  component: AboutPage,
});

const values = [
  { code: "01", title: "Consistency", body: "A unit ordered today should behave like the one ordered last month." },
  { code: "02", title: "Straight answers", body: "We confirm what we can supply, by when, at what cost — in writing." },
  { code: "03", title: "Capability", body: "Standard range plus custom moulds and project-based manufacturing." },
  { code: "04", title: "Accountability", body: "One point of contact from quotation through production to dispatch." },
];

const more = [
  { to: "/quality", label: "How we make precast concrete" },
  { to: "/team", label: "Meet the team" },
  { to: "/projects", label: "Projects we've supplied" },
  { to: "/products", label: "See our products" },
] as const;

function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About"
        title="A Nakuru precast manufacturer"
        lead="Midrift Concrete Works Ltd makes and supplies precast concrete and ready-mix from our yard on Old Nairobi Road, Nakuru."
        image={heroImg}
        imageAlt="Road kerbs stacked in the Midrift yard in Nakuru"
      >
        <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={btn.quote}>
          <MapPin className="size-5" aria-hidden="true" /> Visit the yard
        </a>
        <a href={whatsappLink(WA_MESSAGE)} target="_blank" rel="noreferrer" className={btn.wa}>
          <MessageCircle className="size-5" aria-hidden="true" /> Talk to sales on WhatsApp
        </a>
      </Hero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-[68ch]">
            <SectionHead eyebrow="Who we are" title="Manufacturer first." />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-[17px]">
              Midrift Concrete Works Ltd manufactures precast concrete products — interlocking cabro and paving,
              concrete blocks, ventilation blocks, road and drainage units, and custom precast elements — from our yard
              in {site.location}.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
              Because we produce what we sell, we control quality, quantity and schedule. That matters most to buyers
              whose work stops when material does not arrive.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
              The company is led by Director Dr Joseph Wanjohi, with a team covering sales, engineering, procurement and
              quality control, accounts and HR.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
              We supply individual home builders, contractors, developers, hardware stores and distributors, architects
              and quantity surveyors, and infrastructure and government-related projects.
            </p>
          </div>
          <img
            src={manufacturingImg}
            alt="T-beams stacked in the Midrift yard in Nakuru"
            loading="lazy"
            decoding="async"
            className="aspect-4/3 w-full rounded-[4px] object-cover"
          />
        </div>
      </Section>

      <Section dark>
        <SectionHead eyebrow="How we work" title="Four commitments." />
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.code} className="border-t border-hairline-invert pt-6">
              <span className="font-mono text-[13px] text-accent">{v.code}</span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-foreground/75">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <VisitYard />
        <nav aria-label="More about Midrift" className="mt-12 grid gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {more.map((m) => (
            <Link
              key={m.to}
              to={m.to}
              className="group flex min-h-16 items-center justify-between gap-4 bg-background px-6 py-5 font-display text-lg font-bold tracking-tight transition-colors hover:bg-concrete"
            >
              {m.label}
              <span aria-hidden="true" className="text-accent-ink transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                →
              </span>
            </Link>
          ))}
        </nav>
      </Section>

      <EndBand
        title="Come and see the stock."
        lead="Walk the yard, look at the units and talk to our team before you order. Or send us the product, quantity and site on WhatsApp."
      >
        <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={btn.quote}>
          <MapPin className="size-5" aria-hidden="true" /> Visit the yard
        </a>
        <a href={whatsappLink(WA_MESSAGE)} target="_blank" rel="noreferrer" className={btn.wa}>
          <MessageCircle className="size-5" aria-hidden="true" /> Talk to sales on WhatsApp
        </a>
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
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] px-5 py-3 text-[15px] font-semibold leading-tight transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100";
const btn = {
  wa: `${base} bg-whatsapp text-whatsapp-foreground hover:brightness-95`,
  quote: `${base} bg-accent text-accent-foreground hover:brightness-95`,
};

function Hero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-ink text-ink-foreground">
      <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16 lg:py-20">
        <div>
          <p className="eyebrow text-accent">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl display-1">{title}</h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-foreground/80 md:text-lg">{lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
          <p className="mt-5 text-sm text-ink-foreground/75">
            Or call{" "}
            <a href={site.phoneHref} className="font-semibold text-ink-foreground underline underline-offset-4">
              {site.phone}
            </a>
          </p>
        </div>
        <img
          src={image}
          alt={imageAlt}
          fetchPriority="high"
          decoding="async"
          className="aspect-4/3 w-full rounded-[4px] object-cover"
        />
      </Container>
    </section>
  );
}

function EndBand({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section className="bg-ink text-ink-foreground">
      <Container className="flex flex-col gap-8 py-14 md:py-18 lg:flex-row lg:items-end lg:justify-between lg:py-24">
        <div className="max-w-xl">
          <h2 className="display-2">{title}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-foreground/80">{lead}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
      </Container>
    </section>
  );
}
