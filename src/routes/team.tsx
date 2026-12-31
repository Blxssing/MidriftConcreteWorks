import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { Container, Section, SectionHead } from "@/components/site/primitives";
import { TeamCard } from "@/components/site/TeamCard";
import { VisitYard } from "@/components/site/LocationMap";
import { membersOf, teamGroups, teamValues } from "@/data/team";
import manufacturingImgAsset from "@/assets/tbeam-4.jpg.asset.json";

const manufacturingImg = manufacturingImgAsset.url;

const SITE = "https://midriftconcreteworks.com";
const PATH = "/team";
const TITLE = "Our Team | Midrift Concrete Works, Nakuru";
const DESCRIPTION =
  "Meet the Midrift team: Director Dr Joseph Wanjohi, sales, engineering, procurement and quality control, accounts and HR in Nakuru.";
const WA_MESSAGE = "Hello Midrift, I would like to talk to sales about precast concrete for my site.";

export const Route = createFileRoute("/team")({
  head: () => seo(PATH, TITLE, DESCRIPTION, manufacturingImg),
  component: TeamPage,
});

function GroupHead({ index, title, lead, id }: { index: number; title: string; lead?: string | undefined; id: string }) {
  const g = teamGroups[index];
  return (
    <div className="max-w-3xl">
      {g && (
        <p className="eyebrow">
          <span className="font-mono">{g.code}</span> · {g.label}
        </p>
      )}
      <h2 id={id} className="mt-3 display-2">
        {title}
      </h2>
      {lead && <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{lead}</p>}
    </div>
  );
}

function TeamPage() {
  const leadership = membersOf("leadership");
  const management = membersOf("management");
  const core = membersOf("core");

  return (
    <>
      <Hero
        eyebrow="Meet our team"
        title="The team behind Midrift"
        lead="The people who run the yard, prepare your quotation and check your order."
        image={manufacturingImg}
        imageAlt="The Midrift yard in Nakuru, with T-beams ready to load"
      >
        <WaLink zone="team-hero" message={WA_MESSAGE} label="Talk to sales on WhatsApp" />
        <QuoteButton outline />
      </Hero>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <SectionHead eyebrow="Introduction" title="Built by people who care about the work." />
          <p className="max-w-[68ch] text-[17px] leading-relaxed text-muted-foreground lg:pt-10">
            Our team covers leadership, sales, engineering, procurement and quality control, accounts, HR and digital
            marketing. You can reach sales and our engineer directly.{" "}
            <Link to="/contact" className="font-semibold text-foreground underline underline-offset-4">
              See all direct lines
            </Link>
            .
          </p>
        </div>
      </Section>

      {leadership.length > 0 && (
        <Section className="pt-0">
          <GroupHead index={0} id="team-leadership" title="Leadership" />
          <div className="mt-10 grid gap-6">
            {leadership.map((m) => (
              <TeamCard key={m.position} member={m} featured />
            ))}
          </div>
        </Section>
      )}

      {management.length > 0 && (
        <Section className="pt-0">
          <GroupHead index={1} id="team-management" title="Management" />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {management.map((m) => (
              <TeamCard key={m.position} member={m} />
            ))}
          </div>
        </Section>
      )}

      {core.length > 0 && (
        <Section id="core-team" className="pt-0">
          <GroupHead index={2} id="team-core" title="Our core functions" lead={teamGroups[2]?.lead} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {core.map((m) => (
              <TeamCard key={m.position} member={m} />
            ))}
          </div>
        </Section>
      )}

      <Section dark>
        <SectionHead eyebrow="How we work" title="Four things we hold ourselves to." />
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {teamValues.map((v) => (
            <div key={v.title} className="border-t border-hairline-invert pt-6">
              <h3 className="font-display text-xl font-bold tracking-tight">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-foreground/75">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <VisitYard title="Come and meet us at the yard" />
      </Section>

      <EndBand
        title="Need concrete for your project?"
        lead="Send us the product, quantity and site location. Our team replies with a written quotation."
      >
        <WaLink zone="team-end" message={WA_MESSAGE} label="Talk to sales on WhatsApp" />
        <QuoteButton />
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
