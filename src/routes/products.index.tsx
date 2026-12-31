import { createFileRoute } from "@tanstack/react-router";
import { categories, absoluteUrl, SITE_URL } from "@/data/products";
import { CTABand, Section } from "@/components/site/primitives";
import { ProductFinder } from "@/components/site/ProductFinder";
import { ProductsHero } from "@/components/products/ProductsHero";
import { OrCall, WhatsAppPriceLink, WrittenQuoteButton } from "@/components/products/ProductCtas";
import { WhatsAppPriceBanner } from "@/components/products/WhatsAppPriceBanner";
import cabroImgAsset from "@/assets/cabro-arrow.jpg.asset.json";

const cabroImg = cabroImgAsset.url;

type ProductSearch = { q?: string; family?: string; use?: string };

const TITLE = "Precast Concrete Products in Nakuru | Midrift";
const DESCRIPTION =
  "40 precast products in eight families: cabro, concrete blocks, T-beams, culverts, vent blocks and more. Made in Nakuru. Get a written price.";
const CANONICAL = `${SITE_URL}/products`;
const LIST_MESSAGE = "Hello Midrift, I would like a price for precast concrete. Product: … Quantity: … Site location: …";

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>): ProductSearch => {
    const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);
    const out: ProductSearch = {};
    const q = str(search["q"]);
    const family = str(search["family"]);
    const use = str(search["use"]);
    if (q) out.q = q;
    if (family) out.family = family;
    if (use) out.use = use;
    return out;
  },
  head: ({ match }) => {
    const search = (match?.search ?? {}) as ProductSearch;
    const image = absoluteUrl(cabroImg);
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        // Filtered views (?family=, ?use=) all point at the one listing URL.
        { property: "og:url", content: CANONICAL },
        { property: "og:type", content: "website" },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
        ...(search.q ? [{ name: "robots", content: "noindex,follow" }] : []),
      ],
      links: [{ rel: "canonical", href: CANONICAL }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Precast concrete products",
            url: CANONICAL,
            itemListElement: categories.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.name,
              url: `${SITE_URL}/products/${c.slug}`,
            })),
          }),
        },
      ],
    };
  },
  component: ProductsIndex,
});

function ProductsIndex() {
  return (
    <>
      <ProductsHero
        eyebrow="Product catalogue"
        title="Precast concrete products, made in Nakuru"
        lead="40 products in eight families, cast in our own yard on Old Nairobi Road. Find what you need, then get a written price on WhatsApp."
        image={cabroImg}
        imageAlt="Interlocking cabro paving made by Midrift Concrete Works in Nakuru"
        actions={
          <>
            <WhatsAppPriceLink message={LIST_MESSAGE} context="Products" />
            <WrittenQuoteButton tone="dark" />
          </>
        }
        footnote={<OrCall dark />}
      />

      <Section className="py-10 sm:py-14 md:py-16">
        <ProductFinder />
      </Section>

      <Section className="pt-0 md:pt-0">
        <WhatsAppPriceBanner message={LIST_MESSAGE} context="Products" />
      </Section>

      <CTABand />
    </>
  );
}
