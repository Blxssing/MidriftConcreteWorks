import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, MessageCircle, Phone } from "lucide-react";
import { Container, Section, SectionHead } from "@/components/site/primitives";
import { useQuote } from "@/components/site/QuoteProvider";
import { site, whatsappLink } from "@/data/site";
import manufacturingImgAsset from "@/assets/project-IMG-20260828-WA0006.jpg.asset.json";

const manufacturingImg = manufacturingImgAsset.url;

const SITE = "https://midriftconcreteworks.com";
const TITLE = "Ready-Mix Concrete in Nakuru: C15 to C35 | Midrift";
const DESCRIPTION =
  "Ready-mix concrete from Midrift in Nakuru, C15 to C35 and above. Send the grade, volume, slump and pour date for a written quote.";
const WA_MESSAGE = "Hello Midrift, I need ready-mix. Grade: … Volume (m³): … Slump: … Pour date: … Site: …";
const PRODUCT = "Ready-mix concrete";

export const Route = createFileRoute("/ready-mix")({
  head: () => ({
    ...seo("/ready-mix", TITLE, DESCRIPTION, manufacturingImg),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Ready-mix concrete",
          name: "Ready-mix concrete, C15 to C35 and above",
          url: `${SITE}/ready-mix`,
          provider: { "@id": `${SITE}/#business` },
          areaServed: { "@type": "City", name: "Nakuru" },
        }),
      },
    ],
  }),
  component: ReadyMixPage,
});

const grades = [
  { grade: "C15 / Class 15", use: "Blinding, mass fill, non-structural bases", note: "Nominal mix, unreinforced work" },
  { grade: "C20 / Class 20", use: "Ground slabs, foundations, light structural work", note: "Common domestic grade" },
  { grade: "C25 / Class 25", use: "Suspended slabs, columns, beams, ring beams", note: "Most requested structural grade" },
  { grade: "C30 / Class 30", use: "Heavy-duty slabs, driveways, water-retaining work", note: "Designed mix" },
  { grade: "C35 and above", use: "Bridge decks, industrial floors, precast structural units", note: "Designed mix, on request" },
];

const facts = [
  { k: "Mix options", v: "Nominal or designed mixes; sulphate-resistant cement, plasticiser, retarder, waterproofing and pumping admixtures available on request." },
  { k: "Slump", v: "Typically 50–100 mm for standard placement and 100–150 mm for pumped or congested-reinforcement pours. State the required slump on order." },
  { k: "Minimum order", v: "Part loads are accepted, but a short-load charge applies below a full truck. Confirm the current minimum with the sales desk when booking." },
  { k: "Truck capacity", v: "Transit mixers are loaded per truck to the volume confirmed at booking; large pours are sequenced across multiple loads to avoid cold joints." },
  { k: "Delivery radius", v: "Nakuru town and the surrounding county as standard, with wider Rift Valley deliveries quoted per site. Access, gradient and turning space are checked before dispatch." },
  { k: "Lead time", v: "Book ahead of the pour date. Same-week slots are usually possible; large or early-morning pours should be confirmed in advance." },
  { k: "Testing", v: "Slump testing at discharge and cube sampling for 7-day and 28-day compressive strength, with results issued against your delivery reference." },
  { k: "Pumping", v: "Pumping is arranged through partner plant where a site needs it. Tell us the pour height and distance and we will confirm availability with the quote." },
  { k: "Documentation", v: "Every load is delivered with a batch/delivery ticket recording grade, volume, time of batching and mix details for your records and the engineer's file." },
];

const steps = [
  "Send the pour details: grade, volume in cubic metres, slump, date and time, and the site location.",
  "We confirm mix design, price, truck sequencing and access requirements in writing.",
  "Book the slot — confirmed pours are scheduled and the batching plan is fixed.",
  "Delivery in transit mixers, discharged continuously to keep the pour monolithic.",
  "Slump test at discharge, cubes taken where specified, delivery ticket signed on site.",
  "Test certificates issued at 7 and 28 days against your delivery reference.",
];

const toSend = ["Grade (for example C25)", "Volume in m³", "Slump", "Pour date and time", "Site location"];

function ReadyMixPage() {
  const { openQuote } = useQuote();
  return (
    <>
      <Hero
        eyebrow="Ready-mix concrete · Nakuru"
        title="Ready-mix concrete, batched to your grade"
        lead="C15 to C35 and above, delivered fresh by transit mixer. Send the grade, volume, slump and pour date, and we confirm price, trucks and timing in writing."
        image={manufacturingImg}
        imageAlt="T-beams and filler blocks set out for a suspended slab"
      >
        <a href={whatsappLink(WA_MESSAGE)} target="_blank" rel="noreferrer" className={btn.wa}>
          <MessageCircle className="size-5" aria-hidden="true" /> Book a pour on WhatsApp
        </a>
        <button type="button" onClick={() => openQuote({ product: PRODUCT })} className={btn.quote}>
          <FileText className="size-5" aria-hidden="true" /> Get a written quote
        </button>
      </Hero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)] lg:gap-14">
          <div className="min-w-0">
            <SectionHead eyebrow="Grades" title="Concrete grades and where they are used" />
            {/* Phone: stacked rows. Tablet/desktop: table. */}
            <ul className="mt-8 divide-y divide-hairline border-y border-hairline sm:hidden">
              {grades.map((g) => (
                <li key={g.grade} className="py-4">
                  <p className="font-display text-lg font-bold">{g.grade}</p>
                  <p className="mt-1 text-[15px] leading-relaxed">{g.use}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{g.note}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 hidden overflow-x-auto sm:block">
              <table className="w-full border-collapse text-left text-[15px]">
                <caption className="sr-only">Ready-mix concrete grades, typical uses and notes</caption>
                <thead>
                  <tr className="border-b border-hairline">
                    <th scope="col" className="py-3 pr-4 eyebrow">Grade</th>
                    <th scope="col" className="py-3 pr-4 eyebrow">Typical use</th>
                    <th scope="col" className="py-3 eyebrow">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((g) => (
                    <tr key={g.grade} className="border-b border-hairline align-top">
                      <th scope="row" className="py-4 pr-4 font-semibold whitespace-nowrap">{g.grade}</th>
                      <td className="py-4 pr-4">{g.use}</td>
                      <td className="py-4 text-muted-foreground">{g.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 max-w-[68ch] text-[15px] leading-relaxed text-muted-foreground">
              Final mix design is confirmed against your structural engineer's specification before batching. Where a
              designed mix is required, send the specification with your enquiry.
            </p>

            <h2 className="mt-16 display-2">Supply, delivery and testing</h2>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline md:grid-cols-2">
              {facts.map((f) => (
                <div key={f.k} className="bg-background p-6">
                  <dt className="font-display text-lg font-bold tracking-tight">{f.k}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside aria-label="Book a pour" className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[4px] border border-hairline bg-card p-6">
              <p className="eyebrow">Book a pour</p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight">Get a written price</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">Send us:</p>
              <ul className="mt-2 space-y-1.5 text-[15px]">
                {toSend.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden="true" className="text-accent-ink">•</span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3">
                <a href={whatsappLink(WA_MESSAGE)} target="_blank" rel="noreferrer" className={btn.waLight}>
                  <MessageCircle className="size-5" aria-hidden="true" /> Book a pour on WhatsApp
                </a>
                <button type="button" onClick={() => openQuote({ product: PRODUCT })} className={btn.quoteLight}>
                  <FileText className="size-5" aria-hidden="true" /> Get a written quote
                </button>
                <a href={site.phoneHref} className={btn.line}>
                  <Phone className="size-5" aria-hidden="true" /> Call {site.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section dark>
        <SectionHead eyebrow="Ordering" title="How to order a pour" />
        <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s} className="border-t border-hairline-invert pt-5">
              <span className="font-mono text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-foreground/80">{s}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={whatsappLink(WA_MESSAGE)} target="_blank" rel="noreferrer" className={btn.wa}>
            <MessageCircle className="size-5" aria-hidden="true" /> Book a pour on WhatsApp
          </a>
          <button type="button" onClick={() => openQuote({ product: PRODUCT })} className={btn.quote}>
            <FileText className="size-5" aria-hidden="true" /> Get a written quote
          </button>
        </div>
        <p className="mt-6 text-sm text-ink-foreground/75">
          Yard and office: {site.address} · {site.hours}
        </p>
      </Section>

      <Section className="py-12 md:py-16">
        <p className="max-w-[68ch] text-[15px] leading-relaxed text-muted-foreground">
          Looking for precast instead?{" "}
          <Link to="/products" className="font-semibold text-accent-ink underline underline-offset-4">
            See our precast product families
          </Link>{" "}
          or{" "}
          <Link to="/delivery" className="font-semibold text-accent-ink underline underline-offset-4">
            check delivery and collection
          </Link>
          .
        </p>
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
  waLight: `${base} bg-whatsapp text-whatsapp-foreground hover:brightness-95 focus-visible:outline-ink`,
  quoteLight: `${base} bg-accent text-accent-foreground hover:brightness-95 focus-visible:outline-ink`,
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
