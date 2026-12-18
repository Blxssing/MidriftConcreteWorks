import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Star } from "lucide-react";
import { emailLink, site, whatsappLink } from "@/data/site";
import { categories } from "@/data/products";
import { Wordmark } from "./Wordmark";
import { SocialIcons, WhatsAppIcon } from "./SocialIcons";
import { AgencyAttribution } from "./AgencyCredit";

type FooterLink = { label: string; to: string };

const servicesLinks: FooterLink[] = [
  { label: "Ready-mix concrete", to: "/ready-mix" },
  { label: "Services", to: "/services" },
  { label: "Bulk & wholesale", to: "/bulk-wholesale" },
  { label: "Product catalogue", to: "/catalogue" },
];

const companyLinks: FooterLink[] = [
  { label: "About Midrift", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Who we serve", to: "/solutions" },
  { label: "Quality", to: "/quality" },
  { label: "Team", to: "/team" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Resources", to: "/resources" },
  { label: "Contact", to: "/contact" },
];

const linkCls =
  "inline-flex min-h-10 items-center text-[15px] text-ink-foreground/80 underline-offset-4 transition-colors hover:text-ink-foreground hover:underline";

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="eyebrow font-sans text-accent">{children}</h2>;
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground" data-surface="dark">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-[72px] lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 border-b border-hairline-invert pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Link to="/" aria-label="Midrift Concrete Works, home" className="inline-block">
              <Wordmark size="md" />
            </Link>
            <p className="mt-3 max-w-md text-[15px] text-ink-foreground/80">
              Precast concrete made in our own Nakuru yard, quoted in writing and delivered to your
              site.
            </p>
          </div>
          <SocialIcons invert />
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_1.35fr]">
          <nav aria-labelledby="ft-products">
            <Heading>
              <span id="ft-products">Products</span>
            </Heading>
            <ul className="mt-3">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link to="/products/$category" params={{ category: c.slug }} className={linkCls}>
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/products" className={`${linkCls} font-semibold text-ink-foreground`}>
                  All products
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="ft-services">
            <Heading>
              <span id="ft-services">Ready-mix & services</span>
            </Heading>
            <ul className="mt-3">
              {servicesLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={site.whatsappCatalog} target="_blank" rel="noreferrer" className={linkCls}>
                  WhatsApp catalogue
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <Heading>Delivery</Heading>
            <ul className="mt-3 space-y-2 text-[15px] text-ink-foreground/80">
              <li>Nakuru town: within 15 km of the yard</li>
              <li>Elsewhere: by arrangement</li>
              <li>Or collect from our yard</li>
            </ul>
            <Link to="/delivery" className={`${linkCls} mt-2 font-semibold text-ink-foreground`}>
              Delivery details
            </Link>
          </div>

          <nav aria-labelledby="ft-company">
            <Heading>
              <span id="ft-company">Company</span>
            </Heading>
            <ul className="mt-3">
              {companyLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Heading>Contact & hours</Heading>
            <ul className="mt-3 space-y-1">
              <li>
                <a
                  href={site.phoneHref}
                  className={`${linkCls} gap-2 font-semibold text-ink-foreground tnum`}
                >
                  <Phone className="size-4" aria-hidden="true" /> {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkCls} gap-2`}
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp {site.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={emailLink()} className={`${linkCls} gap-2 break-all`}>
                  <Mail className="size-4 shrink-0" aria-hidden="true" /> {site.email}
                </a>
              </li>
            </ul>
            <address className="mt-4 text-[15px] not-italic text-ink-foreground/80">
              Old Nairobi Road, Nakuru
              <br />
              Next to Shiners Girls High School
            </address>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[14px] text-ink-foreground/80 tnum">
              <dt>Mon – Fri</dt>
              <dd>7:30am – 5:00pm</dd>
              <dt>Saturday</dt>
              <dd>7:30am – 1:00pm</dd>
              <dt>Sunday</dt>
              <dd>Closed</dd>
            </dl>
            <div className="mt-3 flex flex-wrap gap-x-5">
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className={`${linkCls} gap-2 font-semibold text-ink-foreground`}
              >
                <MapPin className="size-4" aria-hidden="true" /> Get directions
              </a>
              <a
                href={site.reviewsUrl}
                target="_blank"
                rel="noreferrer"
                className={`${linkCls} gap-2`}
              >
                <Star className="size-4" aria-hidden="true" /> Google reviews
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline-invert pt-6 text-[13px] text-ink-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <AgencyAttribution />
        </div>
      </div>
    </footer>
  );
}
