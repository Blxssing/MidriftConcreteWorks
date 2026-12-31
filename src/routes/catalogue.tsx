import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileText, MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { categories } from "@/data/products";
import { salesTeam, site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { Container, Section, SectionHead } from "@/components/site/primitives";
import cabroImgAsset from "@/assets/cabro-venus.jpg.asset.json";

const cabroImg = cabroImgAsset.url;

const SITE = "https://midriftconcreteworks.com";
const PATH = "/catalogue";
const TITLE = "WhatsApp Catalogue: Precast Concrete | Midrift";
const DESCRIPTION =
  "Browse Midrift's precast range on WhatsApp: cabro, T-beams, blocks, slabs, culverts and kerbs. Tap a family to chat with our Nakuru sales team.";

/** The WhatsApp Business catalogue runs on the sales office line (site.whatsappCatalog). */
const catalogueLine = salesTeam.find((m) => site.whatsappCatalog.includes(m.whatsapp));

const familyMessage = (family: string) =>
  `Hello Midrift, I would like a price for ${family}.\nProduct:\nQuantity:\nSite location:\nDelivery or collection:`;

export const Route = createFileRoute("/catalogue")({
  head: () => seo(PATH, TITLE, DESCRIPTION, cabroImg),
  component: CataloguePage,
});

function CatalogueLink({ zone, light }: { zone: string; light?: boolean }) {
  return (
    <a
      href={site.whatsappCatalog}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-zone={zone}
      onClick={() => track("whatsapp_catalogue_clicked", { zone })}
      className={light ? btn.waLight : btn.wa}
    >
      <ShoppingBag className="size-5 shrink-0" aria-hidden="true" /> Open the WhatsApp catalogue
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}

function CataloguePage() {
  return (
    <>
      <Hero
        eyebrow="WhatsApp catalogue"
        title="Browse and order on WhatsApp"
        lead="Open our WhatsApp Business catalogue for photos of the full range, or tap a product family below to start a chat with it already in your message."
        image={cabroImg}
        imageAlt="Interlocking cabro paving made by Midrift Concrete Works in Nakuru"
        callLine={false}
      >
        <CatalogueLink zone="catalogue-hero" />
        <a href={site.phoneHref} onClick={() => track("call_clicked", { zone: "catalogue-hero" })} className={btn.lineDark}>
          <Phone className="size-5" aria-hidden="true" /> Call {site.phone}
        </a>
      </Hero>

      <Section>
        <SectionHead
          eyebrow="Browse by family"
          title="Tap a family to start a chat"
          lead="Each card opens WhatsApp with the product family written into your message. Add the quantity and your site location, and we reply with a written price."
        />

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {categories.map((c) => (
            <li key={c.slug}>
              <article className="flex h-full flex-col overflow-hidden rounded-[4px] border border-hairline bg-card">
                {c.image ? (
                  <img
                    src={c.image}
                    alt={`${c.name} made at the Midrift yard in Nakuru`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/3 w-full object-cover"
                  />
                ) : null}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="font-mono text-[13px] text-muted-foreground">{c.code}</span>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-tight">{c.name}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">{c.description}</p>
                  <div className="mt-5 flex flex-col gap-2.5">
                    <WaLink light zone="catalogue-card" message={familyMessage(c.name)} label={`Chat about ${c.name}`} />
                    <div className="grid grid-cols-2 gap-2.5">
                      <Link to="/products/$category" params={{ category: c.slug }} className={btn.line}>
                        Details <ArrowRight className="size-4" aria-hidden="true" />
                        <span className="sr-only"> about {c.name}</span>
                      </Link>
                      <QuoteButton
                        light
                        outline
                        product={c.name}
                        label={
                          <>
                            Written quote<span className="sr-only"> for {c.name}</span>
                          </>
                        }
                      />
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-concrete">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Official catalogue</p>
            <h2 className="mt-3 display-2">The full range, with photos, on WhatsApp.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
              Our WhatsApp Business catalogue is run by the sales office
              {catalogueLine ? ` on ${catalogueLine.phone}` : ""}. Tap any item there to ask about it.
            </p>
          </div>
          <CatalogueLink light zone="catalogue-band" />
        </div>
      </Section>

      <EndBand
        title="Prefer a written quote?"
        lead="Send the product, quantity and site location. We reply with a written quotation showing price, lead time and delivery cost."
      >
        <QuoteButton />
        <WaLink zone="catalogue-end" message={familyMessage("precast concrete")} />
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
