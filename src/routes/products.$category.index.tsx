import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { absoluteUrl, categories, categorySeo, getCategory, photoAlt, SITE_URL, TITLE_MAX } from "@/data/products";
import { CTABand, Section } from "@/components/site/primitives";
import { ProductsHero } from "@/components/products/ProductsHero";
import { ProductCard } from "@/components/products/ProductCard";
import { OrCall, WhatsAppPriceLink, WrittenQuoteButton } from "@/components/products/ProductCtas";
import { WhatsAppPriceBanner } from "@/components/products/WhatsAppPriceBanner";
import { familyMessage } from "@/components/products/links";

/** Page headings per family (copy plan 4.3). */
const HEADINGS: Record<string, { h1: string; lead: string }> = {
  "t-beam": {
    h1: "Precast T-Beams for suspended slabs",
    lead: "Precast T-beams for suspended floor and roof systems, cast and cured in our Nakuru yard. Used with hollow pot or filler blocks, they cut most of the formwork and props an in-situ slab needs.",
  },
  cabro: {
    h1: "Cabro paving blocks, made in Nakuru",
    lead: "14 cabro profiles for driveways, parking yards, estate roads and walkways, from standard interlocking pavers to Meera & Heera, Hexagon and custom designs.",
  },
  "concrete-blocks": {
    h1: "Concrete blocks, balustrades and posts",
    lead: "Hollow, solid, interlocking and hollow pot blocks, plus balustrades (1.5 ft, 2 ft, 3 ft), fence posts, tiles and KPLC Hatari slabs.",
  },
  "paving-slabs": {
    h1: "Concrete paving slabs",
    lead: "Large-format slabs for walkways, terraces and courtyards, cast to an even thickness for level laying.",
  },
  "ventilation-blocks": {
    h1: "Ventilation blocks for airflow and light",
    lead: "Smooth, grill, netted and louver vent blocks, plus custom patterns from bespoke moulds.",
  },
  "road-concrete": {
    h1: "Culverts, kerbs and road precast",
    lead: "Precast culverts (300, 600 and 900mm), road culverts, shallow drains, road kerbs and road reserve boundary markers for civil and estate works.",
  },
  "building-infrastructure": {
    h1: "Precast building components",
    lead: "Waffle slab units, double sinks, wall coping, pillar coping and window sills.",
  },
  "custom-precast": {
    h1: "Custom precast concrete, made to your drawing",
    lead: "When the standard range doesn't fit, we develop the mould, agree the specification and run production to your programme.",
  },
};

const ORDER_LINE = "Send the product, quantity and site location on WhatsApp for a written price.";

export const Route = createFileRoute("/products/$category/")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    if (!category) throw notFound();
    return {
      slug: category.slug,
      name: category.name,
      intro: category.intro,
      image: category.image,
      products: category.products.map((p) => ({ slug: p.slug, name: p.name })),
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product category not found | Midrift" }, { name: "robots", content: "noindex" }] };
    }
    const seo = categorySeo[loaderData.slug];
    const fallbackTitle = `${loaderData.name} in Nakuru | Midrift`;
    const title = seo?.title ?? (fallbackTitle.length <= TITLE_MAX ? fallbackTitle : `${loaderData.name} | Midrift`);
    const description = seo?.description ?? `${loaderData.intro} Made in Nakuru. Get a written quote with delivery.`;
    const url = `${SITE_URL}/products/${loaderData.slug}`;
    const image = loaderData.image ? absoluteUrl(loaderData.image) : undefined;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Products", item: `${SITE_URL}/products` },
                  { "@type": "ListItem", position: 2, name: loaderData.name, item: url },
                ],
              },
              ...(loaderData.products.length
                ? [
                    {
                      "@type": "ItemList",
                      name: loaderData.name,
                      itemListElement: loaderData.products.map((p, i) => ({
                        "@type": "ListItem",
                        position: i + 1,
                        name: p.name,
                        url: `${url}/${p.slug}`,
                      })),
                    },
                  ]
                : []),
            ],
          }),
        },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category: slug } = Route.useParams();
  const category = getCategory(slug)!;
  const others = categories.filter((c) => c.slug !== slug);
  const heading = HEADINGS[slug] ?? { h1: category.name, lead: category.intro };
  const message = familyMessage(category.name);
  const firstSlot = category.photoSlots[0];
  const extraPhotos = category.photoSlots.slice(1);

  return (
    <>
      <ProductsHero
        breadcrumb={
          <nav aria-label="Breadcrumb" className="mb-5 text-[14px] text-ink-foreground/75">
            <Link to="/products" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Products
            </Link>
            <span aria-hidden="true" className="px-2">/</span>
            <span aria-current="page" className="text-ink-foreground">
              {category.name}
            </span>
          </nav>
        }
        eyebrow={`${category.products.length ? `${category.products.length} products · ` : ""}Made in Nakuru`}
        title={heading.h1}
        lead={`${heading.lead} ${ORDER_LINE}`}
        image={category.image}
        imageAlt={photoAlt(category.name, firstSlot?.note)}
        actions={
          <>
            <WhatsAppPriceLink message={message} context={category.name} />
            <WrittenQuoteButton product={category.name} tone="dark" />
          </>
        }
        footnote={<OrCall dark />}
      />

      <Section className="py-10 sm:py-14 md:py-16">
        {category.products.length > 0 ? (
          <>
            <h2 className="sr-only">{category.name} products</h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {category.products.map((p) => (
                <li key={p.slug}>
                  <ProductCard
                    product={{
                      slug: p.slug,
                      name: p.name,
                      summary: p.summary,
                      category: slug,
                      applications: p.applications,
                      image: p.image,
                      imageNote: p.photoSlots[0]?.note,
                    }}
                  />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="max-w-3xl">
            <h2 className="font-display text-[1.75rem] font-extrabold leading-[1.05] sm:text-[2.25rem]">
              Quoted to your project
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed">
              Sizes for {category.name} are quoted to your project. Send your drawing or requirement on WhatsApp and we
              confirm options, quantity and delivery.
            </p>
            <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{category.description}</p>
          </div>
        )}

        {extraPhotos.length > 0 ? (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-extrabold">From our yard and sites</h2>
            <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {extraPhotos.map((s) =>
                s.image ? (
                  <li key={s.image}>
                    <figure className="overflow-hidden rounded-[4px] border border-hairline bg-card">
                      <img
                        src={s.image}
                        alt={photoAlt(category.name, s.note)}
                        loading="lazy"
                        decoding="async"
                        width={800}
                        height={600}
                        className="aspect-4/3 w-full object-cover"
                      />
                      <figcaption className="px-4 py-3 text-[14px] text-muted-foreground">{s.note}</figcaption>
                    </figure>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        ) : null}

        <div className="mt-12">
          <WhatsAppPriceBanner
            title={`Need ${category.name}? Get my price on WhatsApp.`}
            lead="Send the product, quantity and delivery town. Not sure how many? Send your plan or measurements and we'll work out the quantity."
            message={message}
            context={category.name}
            product={category.name}
          />
        </div>
      </Section>

      <Section className="border-t border-hairline bg-concrete py-12 md:py-16">
        <h2 className="font-display text-2xl font-extrabold">Other product families</h2>
        <ul className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((c) => (
            <li key={c.slug} className="border-b border-hairline">
              <Link
                to="/products/$category"
                params={{ category: c.slug }}
                className="flex min-h-12 items-center justify-between gap-3 py-3 text-[16px] font-semibold hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-ink"
              >
                {c.name} <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CTABand title={`Need a quote for ${category.name}?`} />
    </>
  );
}
