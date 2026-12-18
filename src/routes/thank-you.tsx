import type { ReactNode } from "react";
import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { BookOpen, CheckCircle2, Clock, FileText, Mail, MessageCircle, Phone } from "lucide-react";
import { emailLink, site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { Container, Section } from "@/components/site/primitives";

const SITE = "https://midriftconcreteworks.com";
const PATH = "/thank-you";
const TITLE = "Quote Request Received | Midrift";
const DESCRIPTION =
  "Your precast concrete quotation request has been received. Here is what happens next and how to reach the Midrift sales team.";

type Search = { product?: string | undefined; quantity?: string | undefined };

export const Route = createFileRoute("/thank-you")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    product: typeof search["product"] === "string" ? search["product"] : undefined,
    quantity: typeof search["quantity"] === "string" ? search["quantity"] : undefined,
  }),
  head: () => {
    const base = seo(PATH, TITLE, DESCRIPTION);
    return { ...base, meta: [...base.meta, { name: "robots", content: "noindex, follow" }] };
  },
  component: ThankYouPage,
});

const steps = [
  {
    code: "01",
    title: "We review your requirement",
    body: "Our sales team checks the product, quantity and delivery location against current production and stock.",
  },
  {
    code: "02",
    title: "You receive a written quotation",
    body: "Unit pricing, bulk rates where applicable, lead time and transport cost — sent by WhatsApp or email.",
  },
  {
    code: "03",
    title: "Production and delivery scheduled",
    body: "Once confirmed, your order is slotted into the production programme and delivered to site.",
  },
];

function ThankYouPage() {
  const { product, quantity } = useSearch({ from: "/thank-you" });
  const summary = [product, quantity].filter(Boolean).join(" · ");
  const followUp = `Hello Midrift Concrete Works, I have just submitted a quote request${
    product ? ` for ${product}` : ""
  }${quantity ? ` (${quantity})` : ""}. Following up.`;

  const channels = [
    {
      icon: MessageCircle,
      label: "WhatsApp sales",
      value: "Fastest reply — usually within working hours",
      href: whatsappLink(followUp),
      external: true,
      event: "whatsapp_clicked",
    },
    {
      icon: Phone,
      label: `Call ${site.phone}`,
      value: "Speak directly to the sales desk",
      href: site.phoneHref,
      external: false,
      event: "call_clicked",
    },
    {
      icon: Mail,
      label: site.email,
      value: "Send drawings, BQs or specifications",
      href: emailLink(`Quotation follow-up — ${product || "Precast concrete"}`, `${followUp}\n\nAdditional details:\n`),
      external: false,
      event: "email_clicked",
    },
    {
      icon: BookOpen,
      label: "WhatsApp catalogue",
      value: "Browse the full product range",
      href: site.whatsappCatalog,
      external: true,
      event: "whatsapp_catalogue_clicked",
    },
  ];

  return (
    <>
      <section className="bg-ink text-ink-foreground" data-cta-zone="thank-you-hero">
        <Container className="py-14 md:py-20 lg:py-24">
          <p className="inline-flex items-center gap-2 rounded-[4px] bg-accent px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent-foreground">
            <CheckCircle2 className="size-4" aria-hidden="true" /> Request received
          </p>
          <h1 className="mt-6 max-w-4xl display-1 text-balance">Thank you. Your request is with our sales team.</h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-foreground/80 md:text-lg">
            {summary ? `We have your request for ${summary}. ` : "We have your request. "}A member of the Midrift team will
            respond with a written quotation, lead time and delivery cost.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WaLink zone="thank-you-hero" message={followUp} label="Follow up on WhatsApp" />
            <a href={site.phoneHref} onClick={() => track("call_clicked", { zone: "thank-you-hero" })} className={btn.lineDark}>
              <Phone className="size-5" aria-hidden="true" /> Call {site.phone}
            </a>
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm text-ink-foreground/75">
            <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" /> {site.hours}
          </p>
        </Container>
      </section>

      <Section>
        <h2 className="eyebrow">What happens next</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((s) => (
            <li key={s.code} className="border-t border-hairline pt-6">
              <span className="font-mono text-[13px] text-muted-foreground">{s.code}</span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="pt-0">
        <div className="rounded-[4px] border border-hairline bg-card p-5 md:p-10" data-cta-zone="thank-you-followup">
          <h2 className="font-display text-2xl font-bold tracking-tight">Need an answer sooner?</h2>
          <ul className="mt-6 divide-y divide-hairline overflow-hidden rounded-[4px] border border-hairline">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  onClick={() => track(c.event, { zone: "thank-you-followup" })}
                  className="flex min-h-16 items-center gap-4 bg-background px-5 py-4 transition-colors hover:bg-concrete focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
                >
                  <c.icon className="size-5 shrink-0 text-accent-ink" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block break-words text-[15px] font-semibold">{c.label}</span>
                    <span className="block text-sm text-muted-foreground">{c.value}</span>
                  </span>
                  <span aria-hidden="true" className="ml-auto text-accent-ink">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/products" className="inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4">
              Continue browsing products
            </Link>
            <Link to="/" className="inline-flex min-h-11 items-center text-[15px] font-semibold text-muted-foreground hover:text-foreground">
              Back to home
            </Link>
          </div>
        </div>
      </Section>

      <EndBand
        title="Have another requirement to price?"
        lead="Start a new request, or send the product, quantity and site location on WhatsApp."
      >
        <QuoteButton label="Start another request" />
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
