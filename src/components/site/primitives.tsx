import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, Mail, Phone, MapPin, Star, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { whatsappLink, emailLink, productEmailLink, site } from "@/data/site";
import { TBC } from "@/data/products";
import { track } from "@/lib/analytics";
import { useQuote } from "./QuoteProvider";
import { WhatsAppIcon } from "./SocialIcons";
import { Parallax } from "@/components/motion/Parallax";

/* ── Shared button looks (inspiration.md 3.3–3.4: 4px radius, 15px 600, sentence case) ── */

const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 text-[15px] font-semibold transition-[background-color,border-color,color,filter,transform] duration-150 active:scale-[0.98]";

/** Secondary outline button, light or dark surface. */
function outline(dark?: boolean) {
  return cn(
    btnBase,
    "border",
    dark
      ? "border-hairline-invert text-ink-foreground hover:bg-ink-foreground/10"
      : "border-input bg-card text-foreground hover:bg-concrete",
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

/** Section padding: phone 56px, tablet 72px, desktop 112px. */
export function Section({
  children,
  className,
  dark,
  id,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      data-surface={dark ? "dark" : undefined}
      className={cn("py-14 sm:py-[72px] lg:py-28", dark && "bg-ink text-ink-foreground", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && <p className="eyebrow mb-3 text-muted-foreground">{eyebrow}</p>}
      <h2 className="display-2">{title}</h2>
      {lead && <p className="lead measure mt-4 text-muted-foreground">{lead}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image?: string | undefined;
  imageAlt?: string | undefined;
}) {
  return (
    <section data-surface="dark" className="relative overflow-hidden bg-ink text-ink-foreground">
      {image && (
        <Parallax className="absolute inset-0" distance={16}>
          {/* Decorative backdrop under a strong ink scrim; the title says what the page is. */}
          <img
            src={image}
            alt={imageAlt ?? ""}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="size-full scale-[1.04] object-cover opacity-25"
          />
        </Parallax>
      )}
      <Container className="relative py-14 sm:py-20 lg:py-28">
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h1 className="display-1 mt-4 max-w-4xl">{title}</h1>
        {lead && <p className="lead measure mt-5 text-ink-foreground/85">{lead}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <QuoteCTA />
          <WhatsAppCTA dark />
        </div>
        <p className="mt-4 text-[15px] text-ink-foreground/80">
          Or call{" "}
          <a
            href={site.phoneHref}
            className="font-semibold text-ink-foreground underline underline-offset-4 tnum"
          >
            {site.phone}
          </a>
        </p>
      </Container>
    </section>
  );
}

export function AccentLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-accent-ink underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}

/** Opens the shared written-quote form (QuoteDialog). */
export function QuoteCTA({
  label = "Request a written quote",
  product,
}: {
  label?: string;
  product?: string;
}) {
  const { openQuote } = useQuote();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openQuote({ ...(product ? { product } : {}) })}
      className={cn(btnBase, "bg-accent text-accent-foreground hover:brightness-105")}
    >
      <FileText className="size-5" aria-hidden="true" />
      {label}
    </button>
  );
}

function defaultWhatsAppMessage(product?: string) {
  return `Hello Midrift, I would like a price for ${product ?? "precast concrete products"}. Product, quantity and site location:`;
}

/** Opens WhatsApp with a pre-filled message naming the product (copy.md 3.1 #1). */
export function WhatsAppCTA({
  product,
  message,
  dark,
  label = "Get a price on WhatsApp",
}: {
  product?: string;
  message?: string;
  dark?: boolean;
  label?: string;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <a
      href={whatsappLink(message ?? defaultWhatsAppMessage(product))}
      target="_blank"
      rel="noreferrer"
      data-cta-zone="whatsapp"
      onClick={() =>
        track("whatsapp_sales_clicked", {
          placement: "cta",
          source_page: pathname,
          product: product ?? "none",
        })
      }
      className={cn(btnBase, "wa-btn", dark && "border-transparent")}
    >
      <WhatsAppIcon />
      {label}
    </a>
  );
}

/** Full-width WhatsApp callout for use inside page sections. */
export function WhatsAppBanner({
  title = "Get a price on WhatsApp",
  lead = "Send the product, quantity and site location. Our sales team replies with price and lead time.",
  message,
}: {
  title?: string;
  lead?: string;
  message?: string;
}) {
  return (
    <div className="wa-callout flex flex-col gap-5 rounded-md p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div className="max-w-xl">
        <h3 className="display-3">{title}</h3>
        <p className="mt-2 text-[15px] text-muted-foreground">{lead}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <WhatsAppCTA label="Chat to sales on WhatsApp" {...(message ? { message } : {})} />
        <a href={site.whatsappCatalog} target="_blank" rel="noreferrer" className={outline()}>
          <WhatsAppIcon className="text-whatsapp" /> WhatsApp catalogue
        </a>
      </div>
    </div>
  );
}

/** Opens a pre-filled email to sales (mailto). */
export function EmailCTA({
  product,
  subject,
  dark,
}: {
  product?: string;
  subject?: string;
  dark?: boolean;
}) {
  const href = product ? productEmailLink(product) : emailLink(subject);
  return (
    <a
      href={href}
      onClick={() => track("email_sales_clicked", { placement: "cta" })}
      className={outline(dark)}
    >
      <Mail className="size-5" aria-hidden="true" /> Email sales
    </a>
  );
}

/** Opens the yard location in Google Maps. */
export function MapCTA({ dark }: { dark?: boolean }) {
  return (
    <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={outline(dark)}>
      <MapPin className="size-5" aria-hidden="true" /> Get directions
    </a>
  );
}

/** Opens the Google reviews for the yard. */
export function ReviewsCTA({ dark }: { dark?: boolean }) {
  return (
    <a href={site.reviewsUrl} target="_blank" rel="noreferrer" className={outline(dark)}>
      <Star className="size-5" aria-hidden="true" /> Read our Google reviews
    </a>
  );
}

/** Opens the phone dialler on the sales line. */
export function CallCTA({ dark }: { dark?: boolean }) {
  return (
    <a
      href={site.phoneHref}
      onClick={() => track("call_clicked", { placement: "cta" })}
      aria-label={`Call sales on ${site.phone}`}
      className={cn(outline(dark), "tnum")}
    >
      <Phone className="size-5" aria-hidden="true" /> {site.phone}
    </a>
  );
}

export function CTABand({
  title = "Tell us what you're building.",
  lead = "Send your product, quantity and site location. We reply with a written quotation.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="border-y border-hairline bg-concrete">
      <Container className="flex flex-col gap-6 py-14 sm:py-[72px] lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <h2 className="display-2">{title}</h2>
          <p className="mt-3 text-muted-foreground">{lead}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <WhatsAppCTA />
          <QuoteCTA />
          <CallCTA />
        </div>
      </Container>
    </section>
  );
}

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  if (!images.length) return null;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {images.map((src, i) => (
        <figure
          key={src + i}
          className={cn(
            "overflow-hidden rounded-md border border-hairline bg-concrete",
            i === 0 && "sm:col-span-2",
          )}
        >
          <div className="media-zoom">
            <img
              src={src}
              alt={`${alt}, photo ${i + 1}`}
              loading="lazy"
              decoding="async"
              className={cn("w-full object-cover", i === 0 ? "aspect-16/9" : "aspect-4/3")}
            />
          </div>
        </figure>
      ))}
    </div>
  );
}

/** Key–value spec rows. Rows still marked "to be confirmed" are hidden; nothing renders if none remain. */
export function SpecTable({ rows }: { rows: { label: string; value: string }[] }) {
  const shown = rows.filter((r) => r.value.trim() && r.value !== TBC);
  if (!shown.length) return null;
  return (
    <dl className="divide-y divide-hairline border-y border-hairline">
      {shown.map((r) => (
        <div
          key={r.label}
          className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5"
        >
          <dt className="text-[15px] font-semibold">{r.label}</dt>
          <dd className="spec-label text-muted-foreground">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Photo grid; slots without a real photo are hidden rather than shown as placeholders. */
export function PhotoSlots({
  slots,
  title = "Product photography",
}: {
  slots: { label: string; note: string; image?: string; cta: { label: string; message: string } }[];
  title?: string;
}) {
  const withPhotos = (slots ?? []).filter((s) => s.image);
  if (!withPhotos.length) return null;
  return (
    <div>
      <p className="eyebrow text-muted-foreground">{title}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {withPhotos.map((s) => (
          <figure
            key={s.label}
            className="flex flex-col overflow-hidden rounded-md border border-hairline bg-card"
          >
            <div className="media-zoom">
              <img
                src={s.image}
                alt={s.note || s.label}
                loading="lazy"
                decoding="async"
                className="aspect-4/3 w-full object-cover"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-4 py-3">
              <span className="text-[15px] font-semibold">{s.label}</span>
              <WhatsAppCTA product={s.label} message={s.cta.message} label="Ask on WhatsApp" />
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
