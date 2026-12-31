import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, Music2, Phone } from "lucide-react";
import { Container, Section, SectionHead } from "@/components/site/primitives";
import { DeliveryMap, deliveryWhatsAppMessage } from "@/components/site/DeliveryMap";
import logisticsImgAsset from "@/assets/project-IMG-20260828-WA0004.jpg.asset.json";
import { emailLink, site, whatsappLink } from "@/data/site";

const logisticsImg = logisticsImgAsset.url;

const SITE = "https://midriftconcreteworks.com";
const TITLE = "Precast Concrete Delivery in Nakuru | Midrift";
const DESCRIPTION =
  "Local delivery within Nakuru town, wider Rift Valley sites by arrangement, or collect from our yard on Old Nairobi Road. Cost confirmed in your quote.";

const deliveryEmail = emailLink(
  "Delivery enquiry — Midrift Concrete Works",
  `Hello Midrift Concrete Works,

I would like to arrange delivery.

Products and quantities:
Site location:
Date needed:
Site access (lorry size, offloading):

My contact details:
Name:
Phone:

Thank you.`,
);

export const Route = createFileRoute("/delivery")({
  head: () => seo("/delivery", TITLE, DESCRIPTION, logisticsImg),
  component: DeliveryPage,
});

const services = [
  "Project-site delivery coordinated with your works programme",
  "Bulk deliveries for contractors, developers and distributors",
  "Trucking arranged to suit load size and site access",
  "Palletised loading for safe transit and reduced breakage",
  "Scheduled and phased deliveries for large orders",
  "Delivery quantities recorded and confirmed on dispatch",
];

const process = [
  { code: "01", title: "Order confirmed", body: "Products, quantities and delivery location are agreed in the quotation." },
  { code: "02", title: "Delivery scheduled", body: "We agree delivery dates with you, phased where the order is large." },
  { code: "03", title: "Loading", body: "Units are loaded and secured on pallets at the yard for safe transit." },
  { code: "04", title: "Transit", body: "Trucking is arranged to match the load size and the access at your site." },
  { code: "05", title: "Site offloading", body: "Offloading arrangements are confirmed in advance with your site team." },
  { code: "06", title: "Confirmation", body: "Delivered quantities are recorded and confirmed against the order." },
];

const tile =
  "flex min-h-20 items-center gap-4 rounded-[4px] p-5 text-left transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100";

function DeliveryPage() {
  return (
    <>
      <Hero
        eyebrow="Delivery & collection"
        title="From our yard to your site"
        lead="Local delivery within Nakuru town, wider areas by arrangement, or collect from Old Nairobi Road. Delivery cost and dates are confirmed in your quotation."
        image={logisticsImg}
        imageAlt="Cabro being laid at a site in Nakuru County, with the delivery truck behind"
      >
        <a href={whatsappLink(deliveryWhatsAppMessage)} target="_blank" rel="noreferrer" className={btn.wa}>
          <MessageCircle className="size-5" aria-hidden="true" /> Check delivery to my site
        </a>
        <a href={site.phoneHref} className={btn.lineDark}>
          <Phone className="size-5" aria-hidden="true" /> Call {site.phone}
        </a>
      </Hero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="max-w-[68ch]">
            <p className="eyebrow">Delivery areas</p>
            <h2 className="mt-4 display-2">Where we deliver</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-[17px]">
              Midrift operates from {site.location}. Delivery areas, transport charges and lead times are confirmed for
              each order based on your site location, access and load size.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
              We publish confirmed service areas only. Contact our team with your location and we will confirm whether
              we can deliver and what it will cost. You can also collect from the yard.
            </p>
          </div>
          <div>
            <p className="eyebrow">Delivery services</p>
            <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
              {services.map((x) => (
                <li key={x} className="py-4 text-[15px] leading-relaxed">{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="pt-0 md:pt-0">
        <SectionHead
          eyebrow="Service map"
          title="Where we deliver, confirmed."
          lead="The highlighted area is our confirmed delivery zone. Anywhere else, share your site location and we will confirm cost and lead time."
        />
        <div className="mt-10">
          <DeliveryMap />
        </div>
      </Section>

      <Section dark>
        <SectionHead eyebrow="Delivery process" title="Six steps, agreed in advance." />
        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((p) => (
            <li key={p.code} className="border-t border-hairline-invert pt-6">
              <span className="font-mono text-[13px] text-accent">{p.code}</span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-foreground/75">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Talk to logistics"
          title="Fastest ways to book a delivery"
          lead="Message or call us with your site location and load. We confirm scheduling and transport cost the same day."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={whatsappLink(deliveryWhatsAppMessage)}
            target="_blank"
            rel="noreferrer"
            className={`${tile} bg-whatsapp text-whatsapp-foreground hover:brightness-95`}
          >
            <MessageCircle className="size-6 shrink-0" aria-hidden="true" />
            <span>
              <span className="block text-base font-semibold">WhatsApp us</span>
              <span className="block text-sm">{site.whatsappDisplay}</span>
            </span>
          </a>
          <a href={site.phoneHref} className={`${tile} bg-ink text-ink-foreground hover:bg-ink/90`}>
            <Phone className="size-6 shrink-0" aria-hidden="true" />
            <span>
              <span className="block text-base font-semibold">Call us</span>
              <span className="block text-sm opacity-80">{site.phone}</span>
            </span>
          </a>
          <a href={deliveryEmail} className={`${tile} border border-hairline bg-card hover:border-foreground`}>
            <Mail className="size-6 shrink-0 text-accent-ink" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-base font-semibold">Email us</span>
              <span className="block break-all text-sm text-muted-foreground">{site.email}</span>
            </span>
          </a>
          <a
            href={site.socials[0].href}
            target="_blank"
            rel="noreferrer"
            className={`${tile} border border-hairline bg-card hover:border-foreground`}
          >
            <Music2 className="size-6 shrink-0 text-accent-ink" aria-hidden="true" />
            <span>
              <span className="block text-base font-semibold">Watch deliveries on TikTok</span>
              <span className="block text-sm text-muted-foreground">@midriftconcreteworks</span>
            </span>
          </a>
        </div>
      </Section>

      <EndBand
        title="Confirm delivery to your site."
        lead="Share your location, products and the date you need them. We confirm scheduling and cost in your quotation."
      >
        <a href={whatsappLink(deliveryWhatsAppMessage)} target="_blank" rel="noreferrer" className={btn.wa}>
          <MessageCircle className="size-5" aria-hidden="true" /> Check delivery to my site
        </a>
        <a href={site.phoneHref} className={btn.lineDark}>
          <Phone className="size-5" aria-hidden="true" /> Call {site.phone}
        </a>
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
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] px-5 py-3 text-[15px] font-semibold leading-tight transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100";
const btn = {
  wa: `${base} bg-whatsapp text-whatsapp-foreground hover:brightness-95`,
  lineDark: `${base} border border-ink-foreground/35 text-ink-foreground hover:bg-ink-foreground/10`,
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

function EndBand({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section className="bg-ink text-ink-foreground">
      <Container className="flex flex-col gap-8 py-14 md:py-18 lg:flex-row lg:items-end lg:justify-between lg:py-24">
        <div className="max-w-xl">
          <h2 className="display-2">{title}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-foreground/80">{lead}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
      </Container>
    </section>
  );
}
