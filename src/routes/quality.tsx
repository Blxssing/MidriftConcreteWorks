import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, HardHat, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { Container, Section, SectionHead } from "@/components/site/primitives";
import { engineer, whatsappTo } from "@/components/products/links";
import manufacturingImgAsset from "@/assets/culvert-600.jpg.asset.json";
import blocksImgAsset from "@/assets/kenha-markers.jpg.asset.json";

const manufacturingImg = manufacturingImgAsset.url;

const blocksImg = blocksImgAsset.url;

const SITE = "https://midriftconcreteworks.com";
const PATH = "/quality";
const TITLE = "How We Make Precast Concrete | Midrift Nakuru";
const DESCRIPTION =
  "Our eight-stage process: raw materials, mixing, moulding, compaction, curing, quality checks, storage and dispatch. Specs confirmed in writing.";
const SPEC_MESSAGE = `Hello ${engineer?.name ?? "Midrift"}, I would like the specification for a product.\nProduct:\nMy project:`;

export const Route = createFileRoute("/quality")({
  head: () => seo(PATH, TITLE, DESCRIPTION, manufacturingImg),
  component: QualityPage,
});

const steps = [
  { code: "01", title: "Raw materials", body: "Aggregates, sand and cement are selected and stored to keep the mix inputs consistent." },
  { code: "02", title: "Mixing", body: "Materials are batched and mixed to the agreed proportions for the product being produced." },
  { code: "03", title: "Moulding", body: "The mix is placed into product moulds — standard profiles or custom moulds developed for a project." },
  { code: "04", title: "Compaction", body: "Vibration and pressure remove voids so the unit reaches its intended density and edge definition." },
  { code: "05", title: "Curing", body: "Units are cured under controlled conditions before they are moved or handled." },
  { code: "06", title: "Quality control", body: "Units are checked for dimension, edge quality and finish before they are released to stock." },
  { code: "07", title: "Storage", body: "Finished units are stacked and stored on pallets in the yard, organised by product and batch." },
  { code: "08", title: "Loading and dispatch", body: "Orders are loaded and dispatched to site according to the agreed delivery schedule." },
];

/** "Ask for the specification": WhatsApp to the engineer's direct line when listed, else main sales. */
function SpecLink({ light }: { light?: boolean }) {
  return (
    <a
      href={engineer ? whatsappTo(engineer.whatsapp, SPEC_MESSAGE) : whatsappLink(SPEC_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-zone="quality-spec"
      onClick={() => track("whatsapp_sales_clicked", { stage: "engineer", product: "specification" })}
      className={light ? btn.waLight : btn.wa}
    >
      <HardHat className="size-5 shrink-0" aria-hidden="true" /> Ask for the specification
      <span className="sr-only"> (opens WhatsApp{engineer ? ` to ${engineer.name}, our engineer` : ""})</span>
    </a>
  );
}

function QualityPage() {
  return (
    <>
      <Hero
        eyebrow="Quality & manufacturing"
        title="How we make precast concrete"
        lead="Eight controlled stages, the same way every batch, so the units on your site match the units you ordered."
        image={manufacturingImg}
        imageAlt="Concrete culverts in the Midrift yard in Nakuru"
      >
        <SpecLink />
        <QuoteButton outline />
      </Hero>

      <Section>
        <SectionHead
          eyebrow="Production process"
          title="Eight stages, one standard."
          lead="Each stage is the checkpoint for the next. Nothing leaves the yard that has not passed through all eight."
        />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.code} className="bg-background p-6 md:p-7">
              <span className="font-mono text-[13px] text-muted-foreground">{s.code}</span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section className="grid bg-ink text-ink-foreground lg:grid-cols-2">
        <div className="flex items-center px-5 py-14 sm:px-8 md:py-20 lg:px-16 lg:py-24">
          <div className="max-w-lg">
            <p className="eyebrow text-accent">What we publish</p>
            <h2 className="mt-3 display-2">No invented numbers.</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-foreground/80">
              We publish product specifications, strengths and testing information only once they are confirmed for your
              specific order. Where a figure has not been confirmed, this site says so rather than guessing.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-foreground/80">
              Ask our team for the specification relevant to your project and we will confirm it in writing with your
              quotation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <SpecLink />
              <QuoteButton outline />
            </div>
          </div>
        </div>
        <img
          src={blocksImg}
          alt="Road reserve boundary markers cast by Midrift, stacked in the yard"
          loading="lazy"
          decoding="async"
          className="h-full min-h-[280px] w-full object-cover sm:min-h-[360px]"
        />
      </section>

      <Section>
        <div className="flex flex-col gap-6 rounded-[4px] border border-hairline bg-card p-6 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">See it for yourself.</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Visit the yard on {site.location} and look at the stock before you order. Or see the work we've supplied.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={btn.line}>
              Get directions
            </a>
            <Link to="/projects" className={btn.line}>
              See our projects
            </Link>
          </div>
        </div>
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
