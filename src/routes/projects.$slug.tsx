import type { ReactNode } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { FileText, MessageCircle } from "lucide-react";
import { getProject, projects, type Project } from "@/data/projects";
import { site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { useQuote } from "@/components/site/QuoteProvider";
import { Container, Section } from "@/components/site/primitives";

const SITE = "https://midriftconcreteworks.com";
const TITLE_MAX = 60;
const SUFFIX = " | Midrift";

/** "{project name} | Midrift", trimmed at a word boundary to stay within 60 characters. */
function projectTitle(name: string) {
  const full = `${name}${SUFFIX}`;
  if (full.length <= TITLE_MAX) return full;
  const room = TITLE_MAX - SUFFIX.length - 1;
  const cut = name.slice(0, room).replace(/[\s—–-]+\S*$/, "").replace(/[\s—–-]+$/, "");
  return `${cut}…${SUFFIX}`;
}

/** "a, b and c". */
const sayList = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const similarMessage = (p: Project) =>
  `Hello Midrift, I saw the "${p.name}" project. I need ${sayList(
    p.productsSupplied.map((x) => x.label.toLowerCase()),
  )} for my site.\nQuantity or area:\nSite location:`;

/** Data values that only say a detail is not published yet. */
const isPlaceholder = (v: string) => /available on request|to be confirmed/i.test(v);

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { name: project.name, metaDescription: project.metaDescription, image: project.image };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found | Midrift" }, { name: "robots", content: "noindex" }] };
    }
    const path = `/projects/${params.slug}`;
    const base = seo(path, projectTitle(loaderData.name), loaderData.metaDescription, loaderData.image);
    return {
      ...base,
      meta: base.meta.map((m) => ("property" in m && m.property === "og:type" ? { ...m, content: "article" } : m)),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/projects` },
              { "@type": "ListItem", position: 3, name: loaderData.name, item: `${SITE}${path}` },
            ],
          }),
        },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const p = getProject(slug)!;
  const PATH = `/projects/${slug}`;
  const others = projects.filter((x) => x.slug !== slug).slice(0, 3);
  const facts = [
    { label: "Location", value: p.location },
    { label: "Project type", value: p.type },
    { label: "Application", value: p.application },
    { label: "Quantity", value: p.quantity },
    { label: "Status", value: p.completion },
  ].filter((f) => f.value && !isPlaceholder(f.value));
  const message = similarMessage(p);

  return (
    <>
      <Hero
        eyebrow={`Project · ${p.location}`}
        title={p.name}
        lead={p.description}
        image={p.image}
        imageAlt={`${p.name}, ${p.location}`}
        path={PATH}
      >
        <WaLink zone="project-hero" message={message} label="Get a price for similar work" />
        <QuoteButton outline path={PATH} product={p.productsSupplied.map((x) => x.label).join(", ")} />
      </Hero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <h2 className="eyebrow">Project details</h2>
            <dl className="mt-5 divide-y divide-hairline border-y border-hairline">
              {facts.map((f) => (
                <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{f.label}</dt>
                  <dd className="text-[15px] font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="eyebrow mt-10">Products supplied</h2>
            <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
              {p.productsSupplied.map((prod) => (
                <li key={prod.label}>
                  <Link
                    to="/products/$category"
                    params={{ category: prod.category }}
                    className="group flex min-h-14 items-center justify-between gap-4 py-3 font-display text-lg font-bold tracking-tight hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    {prod.label}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {p.gallery.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {p.gallery.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${p.name}, ${p.location}${p.gallery.length > 1 ? ` (photo ${i + 1} of ${p.gallery.length})` : ""}`}
                  loading="lazy"
                  decoding="async"
                  className={`w-full rounded-[4px] bg-concrete object-cover ${
                    i === 0 ? "aspect-16/9 sm:col-span-2" : "aspect-4/3"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </Section>

      <EndBand
        title="Need something similar?"
        lead="Tell us your site location and the area or quantity. We reply with a written quotation showing price, lead time and delivery cost."
      >
        <WaLink zone="project-end" message={message} label="Get a price on WhatsApp" />
        <QuoteButton outline path={PATH} product={p.productsSupplied.map((x) => x.label).join(", ")} />
      </EndBand>

      {others.length > 0 && (
        <Section className="bg-concrete">
          <h2 className="eyebrow">More projects</h2>
          <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  to="/projects/$slug"
                  params={{ slug: o.slug }}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <img
                    src={o.image}
                    alt={`${o.name}, ${o.location}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/3 w-full rounded-[4px] object-cover"
                  />
                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight underline-offset-4 group-hover:underline">
                    {o.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{o.location}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/projects"
            className="mt-8 inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4"
          >
            All projects
          </Link>
        </Section>
      )}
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
  path,
}: {
  label?: ReactNode;
  product?: string;
  light?: boolean;
  outline?: boolean;
  path: string;
}) {
  const { openQuote } = useQuote();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openQuote({ sourcePage: path, ...(product ? { product } : {}) })}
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
  path,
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
  path: string;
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
                onClick={() => track("call_clicked", { zone: "hero", source_page: path })}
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
