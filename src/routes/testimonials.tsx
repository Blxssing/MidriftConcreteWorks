import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { FileText, MapPin, MessageCircle, PenLine, Star } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { Container, Section, SectionHead } from "@/components/site/primitives";
import projectYardAsset from "@/assets/project-IMG-20260828-WA0003.jpg.asset.json";

const projectYard = projectYardAsset.url;

const SITE = "https://midriftconcreteworks.com";
const PATH = "/testimonials";
const TITLE = "Customer Reviews | Midrift Concrete Works";
const DESCRIPTION =
  "Read Google reviews for Midrift Concrete Works in Nakuru, visit our yard on Old Nairobi Road, or leave a review after your delivery.";
const PRICE_MESSAGE = "Hello Midrift, I'd like a price.\nProduct:\nQuantity:\nSite location:";
const REFERENCE_MESSAGE =
  "Hello Midrift, could you share a reference for a job similar to mine?\nProduct:\nSite location:";

export const Route = createFileRoute("/testimonials")({
  head: () => seo(PATH, TITLE, DESCRIPTION, projectYard),
  component: TestimonialsPage,
});

const proof = [
  {
    title: "Read our Google reviews",
    copy: "Every review on our profile is left by a verified Google account — nothing on this page is written by us.",
    href: site.reviewsUrl,
    action: "Read reviews on Google",
    icon: Star,
    event: "reviews_clicked",
  },
  {
    title: "Visit the yard",
    copy: "Old Nairobi Road, Nakuru. Walk the yard, inspect stock and see the moulds and curing beds for yourself.",
    href: site.mapsUrl,
    action: "Get directions",
    icon: MapPin,
    event: "directions_clicked",
  },
  {
    title: "Ask for a reference",
    copy: "Ask for references on a product family or a project type similar to yours and we'll share them directly.",
    href: whatsappLink(REFERENCE_MESSAGE),
    action: "Ask on WhatsApp",
    icon: MessageCircle,
    event: "whatsapp_clicked",
  },
] as const;

const linkBtn = (primary: boolean) => (primary ? btn.quote : btn.lineDark);

function TestimonialsPage() {
  return (
    <>
      <Hero
        eyebrow="Reviews"
        title="Customer reviews"
        lead="We don't write our own reviews. Read what customers say on Google, or visit the yard and judge for yourself."
        image={projectYard}
        imageAlt="A finished cabro driveway at a home in Nakuru County"
      >
        <a
          href={site.reviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("reviews_clicked", { zone: "testimonials-hero" })}
          className={linkBtn(true)}
        >
          <Star className="size-5" aria-hidden="true" /> Read our Google reviews
        </a>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("review_leave_clicked", { zone: "testimonials-hero" })}
          className={linkBtn(false)}
        >
          <PenLine className="size-5" aria-hidden="true" /> Leave a Google review
        </a>
      </Hero>

      <Section>
        <SectionHead
          eyebrow="Verified feedback"
          title="Proof you can check"
          lead="Contractors, developers and homeowners across the Rift Valley buy from us repeatedly. Here is where to see it."
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {proof.map((p) => {
            const Icon = p.icon;
            return (
              <li key={p.title}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track(p.event, { zone: "testimonials-proof" })}
                  className="group flex h-full flex-col rounded-[4px] border border-hairline bg-card p-6 transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:p-7"
                >
                  <Icon className="size-6 text-accent-ink" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">{p.copy}</p>
                  <span className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-accent-ink">
                    {p.action}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                      →
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section className="pt-0">
        <div className="flex flex-col gap-6 rounded-[4px] bg-concrete p-6 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Bought from us before?</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              A short, honest review helps other builders in Nakuru find a supplier they can trust.
            </p>
          </div>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("review_leave_clicked", { zone: "testimonials-band" })}
            className={btn.quoteLight}
          >
            <PenLine className="size-5" aria-hidden="true" /> Leave a Google review
          </a>
        </div>
      </Section>

      <EndBand
        title="Ready to order?"
        lead="Send the product, quantity and site location. We reply with a written quotation showing price, lead time and delivery cost."
      >
        <WaLink zone="testimonials-end" message={PRICE_MESSAGE} />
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
