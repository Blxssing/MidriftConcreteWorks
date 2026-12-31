import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Truck, Factory, CheckCircle2, FileText, MessageCircle } from "lucide-react";
import { Container, Section, SectionHead } from "@/components/site/primitives";
import { useQuote } from "@/components/site/QuoteProvider";
import { site, whatsappLink } from "@/data/site";
import manufacturingImgAsset from "@/assets/tbeam-2.jpg.asset.json";

const manufacturingImg = manufacturingImgAsset.url;

const SITE = "https://midriftconcreteworks.com";
const TITLE = "Ready-Mix and Precast Services in Nakuru | Midrift";
const DESCRIPTION =
  "Ready-mix concrete delivered by transit mixer, and precast manufacturing to your drawing: T-beams, blocks, culverts, kerbs and slabs. Nakuru.";
const WA_MESSAGE = "Hello Midrift, I would like a price for ready-mix concrete or precast manufacturing. Details: …";

const services = [
  {
    icon: Truck,
    code: "S-01",
    name: "Ready-Mix Concrete Production",
    short: "ready-mix concrete",
    message: "Hello Midrift, I would like a price for ready-mix concrete. Grade: … Volume (m³): … Pour date: … Site: …",
    detail: "Grades, slump and how to book a pour",
    lead:
      "Batching and mixing precise ratios of cement, water, sand and aggregate at a dedicated plant, then delivering it fresh to your site in transit mixer trucks.",
    points: [
      "Computer-assisted batching for consistent, repeatable mix ratios",
      "Designed mixes by strength class to suit slabs, columns, foundations and pavements",
      "Slump and workability adjusted to the placing method on site",
      "Transit mixers keep the concrete agitated and workable in transit",
      "Scheduled pours so trucks arrive in sequence and placing never stalls",
      "Batch records issued with every delivery for site quality files",
    ],
  },
  {
    icon: Factory,
    code: "S-02",
    name: "Precast Concrete Manufacturing",
    short: "precast manufacturing",
    message: "Hello Midrift, I would like a price for precast manufacturing to my drawing. Element: … Quantity: … Site: …",
    detail: "Custom precast to your drawing",
    lead:
      "Moulding structural and functional elements off-site — T-beams, paving blocks, masonry blocks, culverts, pipes, kerbs and slabs — cured under control and delivered ready for quick installation.",
    points: [
      "Steel and engineered moulds give tight dimensional tolerance unit after unit",
      "Controlled curing in the yard, independent of weather on your site",
      "Reinforcement placed and cover checked before casting",
      "Units cast in parallel with site works, compressing programme time",
      "Less formwork, less wet trade labour and far less waste on site",
      "Custom moulds produced for project-specific shapes and profiles",
    ],
  },
] as const;

const detailLink =
  "mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-accent-ink underline-offset-4 hover:underline";

const process = [
  { step: "01", title: "Brief & specification", copy: "Share drawings, strength class, quantities and site access." },
  { step: "02", title: "Written quotation", copy: "Priced schedule with lead time and delivery cost to your site." },
  { step: "03", title: "Production", copy: "Batching or casting scheduled against your programme dates." },
  { step: "04", title: "Delivery & support", copy: "Transit mixers or flatbed delivery, with placing guidance." },
];

export const Route = createFileRoute("/services")({
  head: () => {
    const base = seo("/services", TITLE, DESCRIPTION, manufacturingImg);
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                serviceType: "Ready-mix concrete",
                name: "Ready-mix concrete production and delivery",
                url: `${SITE}/ready-mix`,
                provider: { "@id": `${SITE}/#business` },
                areaServed: { "@type": "City", name: "Nakuru" },
              },
              {
                "@type": "Service",
                serviceType: "Precast concrete manufacturing",
                name: "Precast concrete manufacturing to drawing",
                url: `${SITE}/services`,
                provider: { "@id": `${SITE}/#business` },
                areaServed: { "@type": "City", name: "Nakuru" },
              },
            ],
          }),
        },
      ],
    };
  },
  component: ServicesPage,
});

function ServicesPage() {
  const { openQuote } = useQuote();
  return (
    <>
      <Hero
        eyebrow="Services"
        title="Ready-mix concrete and precast manufacturing"
        lead="We batch and deliver ready-mix concrete, and we cast precast elements to your drawing in our Nakuru yard."
        image={manufacturingImg}
        imageAlt="T-beams stacked in the Midrift yard in Nakuru"
      >
        <a href={whatsappLink(WA_MESSAGE)} target="_blank" rel="noreferrer" className={btn.wa}>
          <MessageCircle className="size-5" aria-hidden="true" /> Get my price on WhatsApp
        </a>
        <button type="button" onClick={() => openQuote({ product: "Ready-mix or precast service" })} className={btn.quote}>
          <FileText className="size-5" aria-hidden="true" /> Get a written quote
        </button>
      </Hero>

      {services.map((s, i) => {
        const Icon = s.icon;
        return (
          <Section key={s.code} className={i % 2 === 1 ? "bg-concrete" : ""}>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex size-12 items-center justify-center rounded-[4px] bg-ink text-accent">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[13px] text-muted-foreground">{s.code}</span>
                </div>
                <h2 className="mt-6 display-2">{s.name}</h2>
                <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-[17px]">{s.lead}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href={whatsappLink(s.message)} target="_blank" rel="noreferrer" className={btn.waLight}>
                    <MessageCircle className="size-5" aria-hidden="true" /> Get a price for {s.short}
                  </a>
                  <button type="button" onClick={() => openQuote({ product: s.name })} className={btn.line}>
                    <FileText className="size-5" aria-hidden="true" /> Get a written quote
                  </button>
                </div>
                {s.code === "S-01" ? (
                  <Link to="/ready-mix" className={detailLink}>
                    {s.detail} <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <Link to="/products/$category" params={{ category: "custom-precast" }} className={detailLink}>
                    {s.detail} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
              <ul className="grid gap-px self-start overflow-hidden rounded-[4px] border border-hairline bg-hairline sm:grid-cols-2">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 bg-background p-5 text-[15px] leading-relaxed">
                    <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-accent-ink" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        );
      })}

      <Section>
        <SectionHead
          eyebrow="How it runs"
          title="From brief to delivery"
          lead="A simple, predictable sequence so your programme never waits on materials."
        />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p) => (
            <li key={p.step} className="bg-background p-6">
              <span className="font-mono text-[13px] text-accent-ink">{p.step}</span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.copy}</p>
            </li>
          ))}
        </ol>
      </Section>

      <EndBand
        title="Need concrete on site?"
        lead="Tell us the grade, volume and pour date. We reply with a written quotation."
      >
        <a href={whatsappLink(WA_MESSAGE)} target="_blank" rel="noreferrer" className={btn.wa}>
          <MessageCircle className="size-5" aria-hidden="true" /> Get my price on WhatsApp
        </a>
        <button type="button" onClick={() => openQuote({ product: "Ready-mix or precast service" })} className={btn.quote}>
          <FileText className="size-5" aria-hidden="true" /> Get a written quote
        </button>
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
  waLight: `${base} bg-whatsapp text-whatsapp-foreground hover:brightness-95 focus-visible:outline-ink`,
  line: `${base} border border-hairline bg-background text-foreground hover:border-foreground focus-visible:outline-ink`,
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
          <p className="mt-3 text-sm text-ink-foreground/75">
            Or call{" "}
            <a href={site.phoneHref} className="font-semibold text-ink-foreground underline underline-offset-4">
              {site.phone}
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
      </Container>
    </section>
  );
}
