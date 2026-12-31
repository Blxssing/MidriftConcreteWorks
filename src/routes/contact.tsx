import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Clock, FileText, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { emailLink, salesTeam, site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { SocialIcons } from "@/components/site/SocialIcons";
import { Container, Section } from "@/components/site/primitives";
import { QuoteLauncher } from "@/components/site/QuoteLauncher";
import { LocationMap, YARD_LANDMARK } from "@/components/site/LocationMap";
import yardAsset from "@/assets/road-kerbs.jpg.asset.json";

const yard = yardAsset.url;

const SITE = "https://midriftconcreteworks.com";
const PATH = "/contact";
const TITLE = "Contact Midrift: Get a Precast Quote in Nakuru";
const DESCRIPTION =
  "WhatsApp or call 0791 502 707, email or visit our yard on Old Nairobi Road, Nakuru. Send product, quantity and site for a written quote.";
const WA_MESSAGE =
  "Hello Midrift, I'd like a price.\nProduct:\nQuantity:\nSite location:\nDelivery or collection:";

export const Route = createFileRoute("/contact")({
  head: () => seo(PATH, TITLE, DESCRIPTION, yard),
  component: ContactPage,
});

const telHref = (phone: string) => `tel:+254${phone.replace(/\D/g, "").replace(/^0/, "")}`;

const channels = [
  { icon: Phone, label: "Call sales", value: site.phone, href: site.phoneHref, event: "call_clicked" },
  {
    icon: MessageCircle,
    label: "WhatsApp sales",
    value: site.whatsappDisplay,
    href: whatsappLink(WA_MESSAGE),
    external: true,
    event: "whatsapp_clicked",
  },
  {
    icon: BookOpen,
    label: "WhatsApp catalogue",
    value: "Browse the full range",
    href: site.whatsappCatalog,
    external: true,
    event: "whatsapp_catalogue_clicked",
  },
  { icon: Mail, label: "Email", value: site.email, href: emailLink(), event: "email_clicked" },
] as const;

function YardCard() {
  return (
    <div className="rounded-[4px] border border-hairline-invert bg-ink-foreground/5 p-6 md:p-8">
      <p className="eyebrow text-accent">Visit the yard</p>
      <p className="mt-3 flex items-start gap-2 text-[17px] font-semibold">
        <MapPin className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
        {site.location}
      </p>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-foreground/75">{YARD_LANDMARK}</p>
      <p className="mt-5 flex items-start gap-2 text-[15px] leading-relaxed text-ink-foreground/85">
        <Clock className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
        {site.hours}
      </p>
      <a
        href={site.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("directions_clicked", { zone: "contact-hero" })}
        className={`${btn.lineDark} mt-6 w-full sm:w-auto`}
      >
        <Navigation className="size-4" aria-hidden="true" /> Get directions
      </a>
    </div>
  );
}

function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Get a price or visit the yard"
        lead="WhatsApp is fastest. Send the product, quantity and site location, and we reply with a written quotation."
        aside={<YardCard />}
        callLine={false}
      >
        <WaLink zone="contact-hero" message={WA_MESSAGE} />
        <a href={site.phoneHref} onClick={() => track("call_clicked", { zone: "contact-hero" })} className={btn.lineDark}>
          <Phone className="size-5" aria-hidden="true" /> Call {site.phone}
        </a>
        <QuoteButton outline />
      </Hero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Direct lines</p>
            <ul className="mt-5 divide-y divide-hairline overflow-hidden rounded-[4px] border border-hairline bg-card">
              {channels.map((d) => {
                const Icon = d.icon;
                return (
                  <li key={d.label}>
                    <a
                      href={d.href}
                      {...("external" in d ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      onClick={() => track(d.event, { zone: "contact-lines" })}
                      className="flex min-h-16 items-center gap-4 px-5 py-4 transition-colors hover:bg-concrete focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
                    >
                      <Icon className="size-5 shrink-0 text-accent-ink" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                          {d.label}
                        </span>
                        <span className="mt-0.5 block break-words text-[16px] font-semibold">{d.value}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <p className="eyebrow mt-10">Talk to a person</p>
            <ul className="mt-5 divide-y divide-hairline overflow-hidden rounded-[4px] border border-hairline bg-card">
              {salesTeam.map((m) => (
                <li key={m.phone}>
                  <a
                    href={telHref(m.phone)}
                    onClick={() => track("call_clicked", { zone: "contact-team", person: m.role })}
                    className="flex min-h-14 items-center justify-between gap-4 px-5 py-3 transition-colors hover:bg-concrete focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
                  >
                    <span>
                      <span className="block text-[15px] font-semibold">{m.name}</span>
                      <span className="block text-sm text-muted-foreground">{m.role}</span>
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-[14px] tabular-nums">
                      <Phone className="size-4 text-accent-ink" aria-hidden="true" />
                      {m.phone}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="eyebrow mt-10">Follow Midrift</p>
            <SocialIcons className="mt-4" />
          </div>

          <QuoteLauncher />
        </div>

        <div className="mt-14">
          <LocationMap />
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
