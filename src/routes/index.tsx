import { createFileRoute } from "@tanstack/react-router";
import { TextMarquee } from "@/components/site/Marquee";
import { HomeHero } from "@/components/home/HomeHero";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { ProductTour } from "@/components/home/ProductTour";
import { BuildingGuide } from "@/components/home/BuildingGuide";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { HowItWorks } from "@/components/home/HowItWorks";
import { YardDelivery } from "@/components/home/YardDelivery";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { PeopleAndReviews } from "@/components/home/PeopleAndReviews";
import { HomeFaq, homeFaqJsonLd } from "@/components/home/HomeFaq";
import { FinalCta } from "@/components/home/FinalCta";

const PAGE_URL = "https://midriftconcreteworks.com/";
/** copy.md 5.2 */
const TITLE = "Precast Concrete in Nakuru: Cabro, Blocks | Midrift";
const DESCRIPTION =
  "Cabro, concrete blocks, T-beams, culverts and ready-mix made in our Nakuru yard on Old Nairobi Road. Written quotes, site delivery or collection.";
const OG_IMAGE = "https://midriftconcreteworks.com/og-home.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: PAGE_URL },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: "Precast concrete products at the Midrift yard in Nakuru" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(homeFaqJsonLd) }],
  }),
  component: Home,
});

/**
 * Home: copy.md 4.1 content in the inspiration.md 3.5 order.
 * hero → category tiles → product tour → what you're building → what we do + quality
 * → how to order → yard & delivery → projects → who we serve, team & Google reviews
 * → FAQ (FAQPage JSON-LD) → final CTA band.
 * No WebGL / 3D on this route; the hero photo is the static LCP image.
 */
function Home() {
  return (
    <>
      <HomeHero />
      <CategoryTiles />
      <TextMarquee
        items={["Cabro", "Concrete blocks", "T-beams", "Culverts", "Ventilation blocks", "Kerbs", "Ready-mix", "Custom precast"]}
        className="mt-10 bg-concrete sm:mt-12"
      />
      <ProductTour id="products" skipTo="guide" />
      <BuildingGuide />
      <WhatWeDo />
      <HowItWorks className="border-t border-hairline" />
      <YardDelivery />
      <ProjectsPreview />
      <PeopleAndReviews />
      <HomeFaq />
      <FinalCta />
    </>
  );
}
