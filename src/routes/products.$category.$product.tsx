import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  absoluteUrl,
  getCategory,
  getProduct,
  productDescription,
  productTitle,
  publishedSpecs,
  relatedProducts,
  SITE_URL,
} from "@/data/products";
import { Container, Section } from "@/components/site/primitives";
import { ProductGallery } from "@/components/products/ProductGallery";
import { SectionTabs } from "@/components/products/SectionTabs";
import { SpecBlock } from "@/components/products/SpecBlock";
import { PriceChecklist } from "@/components/products/PriceChecklist";
import { AreaCalculator } from "@/components/products/AreaCalculator";
import { FaqList } from "@/components/products/FaqList";
import { ProductCard } from "@/components/products/ProductCard";
import { WhatsAppPriceBanner } from "@/components/products/WhatsAppPriceBanner";
import { OrCall, WhatsAppPriceLink, WrittenQuoteButton } from "@/components/products/ProductCtas";
import { priceMessage } from "@/components/products/links";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "specs", label: "Specs" },
  { id: "faqs", label: "FAQs" },
];

/** Paved-area products where a length × width helper is useful. */
const usesArea = (categorySlug: string, productSlug: string) =>
  categorySlug === "cabro" || productSlug === "concrete-tiles";

export const Route = createFileRoute("/products/$category/$product")({
  loader: ({ params }) => {
    const product = getProduct(params.category, params.product);
    if (!product) throw notFound();
    const category = getCategory(params.category)!;
    const images = [product.image, ...product.photoSlots.map((s) => s.image)].filter(
      (src, i, all): src is string => !!src && all.indexOf(src) === i,
    );
    return {
      name: product.name,
      title: productTitle(product),
      metaDescription: productDescription(product),
      description: product.description,
      images,
      categoryName: category.name,
      categorySlug: category.slug,
      slug: product.slug,
      properties: publishedSpecs(product),
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product not found | Midrift" }, { name: "robots", content: "noindex" }] };
    }
    const { title, metaDescription: description } = loaderData;
    const url = `${SITE_URL}/products/${loaderData.categorySlug}/${loaderData.slug}`;
    const images = loaderData.images.map(absoluteUrl);
    const ogImage = images[0];
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(ogImage
          ? [
              { property: "og:image", content: ogImage },
              { property: "og:image:alt", content: `${loaderData.name} made by Midrift Concrete Works in Nakuru` },
              { name: "twitter:image", content: ogImage },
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
                "@type": "Product",
                name: loaderData.name,
                description: loaderData.description,
                category: loaderData.categoryName,
                url,
                ...(images.length ? { image: images } : {}),
                brand: { "@type": "Brand", name: "Midrift Concrete Works" },
                manufacturer: { "@type": "Organization", name: "Midrift Concrete Works Ltd", url: SITE_URL },
                ...(loaderData.properties.length
                  ? {
                      additionalProperty: loaderData.properties.map((p) => ({
                        "@type": "PropertyValue",
                        name: p.label,
                        value: p.value,
                      })),
                    }
                  : {}),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Products", item: `${SITE_URL}/products` },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: loaderData.categoryName,
                    item: `${SITE_URL}/products/${loaderData.categorySlug}`,
                  },
                  { "@type": "ListItem", position: 3, name: loaderData.name, item: url },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const params = Route.useParams();
  const product = getProduct(params.category, params.product)!;
  const category = getCategory(params.category)!;
  const related = relatedProducts(product, 4);
  const message = priceMessage(product.name);
  const photos = [
    ...(product.image && !product.photoSlots.some((s) => s.image === product.image)
      ? [{ image: product.image, note: undefined }]
      : []),
    ...product.photoSlots.flatMap((s) => (s.image ? [{ image: s.image, note: s.note }] : [])),
  ];
  const showArea = usesArea(category.slug, product.slug);

  return (
    <>
      <div className="border-b border-hairline bg-concrete">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 py-2 text-[14px] text-muted-foreground">
              <li>
                <Link to="/products" className="inline-flex min-h-11 items-center hover:text-foreground hover:underline">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  to="/products/$category"
                  params={{ category: category.slug }}
                  className="inline-flex min-h-11 items-center hover:text-foreground hover:underline"
                >
                  {category.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {product.name}
              </li>
            </ol>
          </nav>
        </Container>
      </div>

      <Section className="py-8 sm:py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="lg:order-2">
            <ProductGallery name={product.name} photos={photos} />
          </div>
          <div className="lg:order-1">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {category.name} · Made in Nakuru
            </p>
            <h1 className="mt-3 font-display text-[2.25rem] font-extrabold uppercase leading-[0.98] tracking-[-0.01em] sm:text-[3.25rem]">
              {product.name}
            </h1>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.5] text-muted-foreground sm:text-lg">
              {product.summary}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppPriceLink message={message} context={product.name} />
              <WrittenQuoteButton product={product.name} />
            </div>
            <OrCall className="mt-3" />
          </div>
        </div>
      </Section>

      <SectionTabs tabs={TABS} className="md:hidden" />

      <Container className="pb-16 pt-8 sm:pt-10 md:pb-24">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
          <div className="min-w-0 space-y-14">
            <section id="overview" tabIndex={-1} aria-labelledby="overview-h" className="scroll-mt-20 outline-none">
              <h2 id="overview-h" className="font-display text-[1.75rem] font-extrabold leading-[1.05] sm:text-[2.25rem]">
                Overview
              </h2>
              <p className="mt-4 max-w-[68ch] text-[16px] leading-relaxed lg:text-[17px]">{product.description}</p>
              {product.applications.length ? (
                <div className="mt-6">
                  <h3 className="text-[14px] font-semibold">Used for</h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {product.applications.map((a) => (
                      <li key={a} className="rounded-full border border-hairline bg-card px-3 py-1.5 text-[14px]">
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <PriceChecklist className="mt-8 rounded-[4px] border border-hairline bg-card p-4 sm:p-5 md:hidden" />
              {showArea ? (
                <div className="mt-6 max-w-md">
                  <AreaCalculator product={product.name} />
                </div>
              ) : null}
            </section>

            <section id="specs" tabIndex={-1} aria-labelledby="specs-h" className="scroll-mt-20 outline-none">
              <h2 id="specs-h" className="font-display text-[1.75rem] font-extrabold leading-[1.05] sm:text-[2.25rem]">
                Specifications
              </h2>
              <div className="mt-5">
                <SpecBlock product={product} />
              </div>
            </section>

            <section aria-labelledby="quality-h" className="rounded-[4px] bg-ink p-6 text-ink-foreground sm:p-8">
              <h2 id="quality-h" className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                Made the same way, every batch.
              </h2>
              <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-foreground/85">
                {product.name} is manufactured through the same controlled mixing, moulding, compaction and curing
                sequence used across our range, so units are dimensionally consistent from batch to batch.
              </p>
              <Link
                to="/quality"
                className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-accent"
              >
                How we make it <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </section>

            <section id="faqs" tabIndex={-1} aria-labelledby="faqs-h" className="scroll-mt-20 outline-none">
              <h2 id="faqs-h" className="font-display text-[1.75rem] font-extrabold leading-[1.05] sm:text-[2.25rem]">
                Questions about {product.name}
              </h2>
              <div className="mt-5">
                <FaqList faqs={product.faqs} />
              </div>
            </section>
          </div>

          <aside aria-label={`Get a price for ${product.name}`} className="hidden md:block">
            <div className="sticky top-[calc(var(--site-header-offset,0px)+1.5rem)] rounded-[4px] border border-hairline bg-card p-5 lg:p-6">
              <p className="font-display text-xl font-extrabold leading-tight">Get a price for {product.name}</p>
              <PriceChecklist className="mt-5" />
              <div className="mt-6 grid gap-3">
                <WhatsAppPriceLink message={message} context={product.name} />
                <WrittenQuoteButton product={product.name} />
              </div>
              <OrCall className="mt-2" />
            </div>
          </aside>
        </div>
      </Container>

      {related.length > 0 ? (
        <Section className="border-t border-hairline bg-concrete py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-[1.75rem] font-extrabold leading-[1.05] sm:text-[2.25rem]">
              More {category.name}
            </h2>
            <Link
              to="/products/$category"
              params={{ category: category.slug }}
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent-ink hover:underline"
            >
              See all {category.name} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug}>
                <ProductCard
                  product={{
                    slug: r.slug,
                    name: r.name,
                    summary: r.summary,
                    category: category.slug,
                    applications: r.applications,
                    image: r.image,
                    imageNote: r.photoSlots[0]?.note,
                  }}
                />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section className="py-12 md:py-16">
        <WhatsAppPriceBanner
          title={`Ready to order ${product.name}?`}
          lead="Send the product, quantity and delivery town. Not sure how many? Send your plan or measurements and we'll work out the quantity."
          message={message}
          context={product.name}
          product={product.name}
          showCatalogue={false}
        />
      </Section>
    </>
  );
}
