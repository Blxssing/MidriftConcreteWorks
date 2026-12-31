import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { Container, Section, SectionHead } from "@/components/site/primitives";
import logisticsImgAsset from "@/assets/project-IMG-20260828-WA0001.jpg.asset.json";

const logisticsImg = logisticsImgAsset.url;

const SITE = "https://midriftconcreteworks.com";
const PATH = "/bulk-wholesale";
const TITLE = "Bulk and Wholesale Precast Concrete | Midrift";
const DESCRIPTION =
  "Bulk and trade supply for contractors, developers and hardware stores: volume pricing, scheduled production and phased delivery from Nakuru.";
const PRODUCT = "Bulk / trade supply";
const WA_MESSAGE =
  "Hello Midrift, I would like to discuss bulk / trade pricing.\nProducts:\nQuantities:\nDelivery schedule:\nSite or store location:";
const WA_STORE =
  "Hello Midrift, I run a hardware store and would like to stock your products.\nProducts:\nStore location:";

export const Route = createFileRoute("/bulk-wholesale")({
  head: () => seo(PATH, TITLE, DESCRIPTION, logisticsImg),
  component: BulkPage,
});

const benefits = [
  { code: "01", title: "Volume pricing", body: "Pricing structured for quantity, repeat orders and long supply agreements." },
  { code: "02", title: "Scheduled production", body: "Dedicated production runs planned against your programme, not left to stock chance." },
  { code: "03", title: "Consolidated supply", body: "Paving, blocks, kerbs and drainage under one order and one point of contact." },
  { code: "04", title: "Batch consistency", body: "Profiles and colour held consistent across phases of a large order." },
  { code: "05", title: "Scheduled deliveries", body: "Deliveries released to site as the works require, reducing on-site storage." },
  { code: "06", title: "Trade support", body: "Product information and direct contact with the people running production." },
];

const audiences = [
  { name: "Contractors", to: "contractors" },
  { name: "Real estate developers", to: "real-estate-developers" },
  { name: "Hardware stores and distributors", to: "hardware-distributors" },
  { name: "County and infrastructure projects", to: "government-infrastructure" },
];

function BulkPage() {
  return (
    <>
      <Hero
        eyebrow="Trade & bulk"
        title="Bulk and trade supply"
        lead="For contractors, developers, hardware stores and county projects that order by the lorry-load. Volume pricing, scheduled production and phased delivery."
        image={logisticsImg}
        imageAlt="A crew offloading cabro from the delivery truck at a site in Nakuru County"
      >
        <QuoteButton label="Request trade pricing" product={PRODUCT} />
        <WaLink zone="bulk-hero" message={WA_MESSAGE} label="Talk to sales on WhatsApp" />
      </Hero>

      <Section>
        <SectionHead eyebrow="Why buy in bulk from Midrift" title="Predictable supply, predictable cost." />
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.code} className="border-t border-hairline pt-6">
              <span className="font-mono text-[13px] text-muted-foreground">{b.code}</span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{b.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{b.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-concrete">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Wholesale partnerships</p>
            <h2 className="mt-3 display-2">Stock Midrift products in your store.</h2>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-muted-foreground">
              Hardware stores and distributors can carry our fast-moving lines with agreed trade terms and a restocking
              schedule that matches their turnover. We handle production planning so your shelves and yard stay
              supplied.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <QuoteButton light label="Request trade pricing" product={PRODUCT} />
              <WaLink light zone="bulk-wholesale" message={WA_STORE} label="Talk to sales on WhatsApp" />
            </div>
          </div>
          <div>
            <p className="eyebrow">Who this is for</p>
            <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
              {audiences.map((a) => (
                <li key={a.to}>
                  <Link
                    to="/solutions/$slug"
                    params={{ slug: a.to }}
                    className="group flex min-h-14 items-center justify-between gap-4 py-4 font-display text-lg font-bold tracking-tight hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    {a.name}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] text-muted-foreground">
              Planning deliveries?{" "}
              <Link to="/delivery" className="font-semibold text-foreground underline underline-offset-4">
                See delivery and collection
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <EndBand
        title="Request trade pricing."
        lead="Send your product list, quantities and delivery schedule. We reply with a written bulk quotation."
      >
        <QuoteButton label="Request trade pricing" product={PRODUCT} />
        <WaLink zone="bulk-end" message={WA_MESSAGE} label="Talk to sales on WhatsApp" />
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
