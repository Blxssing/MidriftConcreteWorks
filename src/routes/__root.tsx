import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ScrollHint } from "@/components/site/ScrollHint";
import { MobileActionBar } from "@/components/site/MobileActionBar";
import { SiteIntro, INTRO_HEAD_SCRIPT } from "@/components/site/SiteIntro";
import { QuoteProvider } from "@/components/site/QuoteProvider";
import { Toaster } from "@/components/ui/sonner";
import { initAnalytics, trackPageView } from "@/lib/analytics";
import { site, whatsappLink } from "@/data/site";

const primaryBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-accent-foreground transition-[filter,transform] duration-150 hover:brightness-105 active:scale-[0.98]";
const secondaryBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-input bg-card px-6 text-[15px] font-semibold text-foreground transition-colors hover:bg-concrete";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-16">
      <div className="max-w-md text-center">
        <p className="eyebrow text-muted-foreground">Error 404</p>
        <h1 className="display-2 mt-3">We can't find that page</h1>
        <p className="mt-4 text-muted-foreground">
          It may have moved. Try our products, or message us on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/products" className={primaryBtn}>
            See products
          </Link>
          <a
            href={whatsappLink(
              "Hello Midrift, I was looking for a page on your website. Can you help?",
            )}
            target="_blank"
            rel="noreferrer"
            className="wa-btn inline-flex min-h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold"
          >
            WhatsApp us
          </a>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Or call{" "}
          <a
            href={site.phoneHref}
            className="font-semibold text-foreground underline underline-offset-4"
          >
            {site.phone}
          </a>
        </p>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-16">
      <div className="max-w-md text-center">
        <h1 className="display-3">This page didn't load</h1>
        <p className="mt-3 text-muted-foreground">
          Something went wrong on our end. Try again, or call {site.phone} and we'll help.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className={primaryBtn}
          >
            Try again
          </button>
          <a href="/" className={secondaryBtn}>
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const SITE_URL = "https://midriftconcreteworks.com";
const DEFAULT_TITLE = "Precast Concrete in Nakuru: Cabro, Blocks | Midrift";
const DEFAULT_DESCRIPTION =
  "Cabro, concrete blocks, T-beams, culverts and ready-mix made in our Nakuru yard on Old Nairobi Road. Written quotes, site delivery or collection.";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-home.jpg`;

/** Organization / LocalBusiness graph (copy.md 5.3). Real data only: no geo, rating, founding date or price range. */
const businessJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Midrift Concrete Works",
      url: SITE_URL,
      inLanguage: "en-KE",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": ["LocalBusiness", "Manufacturer"],
      "@id": `${SITE_URL}/#business`,
      name: site.name,
      alternateName: "Midrift Concrete Works",
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.png`,
      image: DEFAULT_OG_IMAGE,
      description:
        "Manufacturer of precast concrete in Nakuru, Kenya: cabro, concrete blocks, T-beams, culverts, kerbs, ventilation blocks and custom precast, plus ready-mix concrete.",
      telephone: "+254791502707",
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Old Nairobi Road",
        addressLocality: "Nakuru",
        addressRegion: "Nakuru County",
        addressCountry: "KE",
      },
      hasMap: site.mapsUrl,
      areaServed: [
        { "@type": "City", name: "Nakuru" },
        { "@type": "AdministrativeArea", name: "Nakuru County" },
      ],
      sameAs: [
        ...site.socials.filter((s) => s.href && s.href !== "#").map((s) => s.href),
        site.reviewsUrl,
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "07:30",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday"],
          opens: "07:30",
          closes: "13:00",
        },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: "+254791502707",
          areaServed: "KE",
          availableLanguage: ["en"],
        },
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: "+254745240050",
          areaServed: "KE",
          availableLanguage: ["en"],
        },
      ],
      employee: { "@type": "Person", name: "Dr Joseph Wanjohi", jobTitle: "Director" },
      makesOffer: {
        "@type": "OfferCatalog",
        name: "Precast concrete products",
        url: `${SITE_URL}/products`,
      },
    },
  ],
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#f8f7f4" },
      { name: "google-site-verification", content: "kJZNULEKA6PSDogzKfFqHSofclwQWM5GiaMcKJstdBk" },
      { name: "google-site-verification", content: "fd9l1WkFHBMUkJjBJ1OOnb4L7YKc8Mnbg9cfKvdhEi0" },
      { title: DEFAULT_TITLE },
      { name: "description", content: DEFAULT_DESCRIPTION },
      { name: "author", content: site.name },
      { property: "og:type", content: "website" },
      { property: "og:title", content: DEFAULT_TITLE },
      { property: "og:description", content: DEFAULT_DESCRIPTION },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      {
        property: "og:image:alt",
        content: "Midrift banner showing coloured cabro paving, kerbs and precast culverts",
      },
      { property: "og:site_name", content: "Midrift Concrete Works" },
      { property: "og:locale", content: "en_KE" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(businessJsonLd) }],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=IBM+Plex+Mono:wght@500&family=Inter:wght@400..600&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-KE">
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: INTRO_HEAD_SCRIPT }} />
      </head>
      <body>
        <SiteIntro />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const routerInstance = useRouter();

  useEffect(() => {
    initAnalytics();
    trackPageView(window.location.pathname);
    return routerInstance.subscribe("onResolved", ({ toLocation }) => {
      trackPageView(toLocation.pathname);
    });
  }, [routerInstance]);

  return (
    <QueryClientProvider client={queryClient}>
      <QuoteProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-ink-foreground"
        >
          Skip to content
        </a>
        <div className="flex min-h-dvh flex-col">
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
            {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
            <Outlet />
          </main>
          <SiteFooter />
        </div>
        {/* One floating layer on phone/tablet; body has bottom padding for it (styles.css). */}
        <MobileActionBar />
        <ScrollHint />
        <Toaster position="top-right" />
      </QuoteProvider>
    </QueryClientProvider>
  );
}
