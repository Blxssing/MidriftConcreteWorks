import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Navigation, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { track } from "@/lib/analytics";
import { Eyebrow, WhatsAppButton, Wrap, arrowLink, sectionY } from "./shared";
import { OpenNow } from "./OpenNow";

export function YardDelivery({ className }: { className?: string }) {
  const delivery = projects.find((p) => p.slug === "estate-paving-phased-delivery");

  return (
    <section
      id="yard"
      aria-labelledby="home-yard-title"
      className={cn("scroll-mt-32 bg-ink text-ink-foreground", sectionY, className)}
    >
      <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <Eyebrow dark>Come and see</Eyebrow>
          <h2 id="home-yard-title" className="display-2 mt-3 text-balance">
            See the stock before you order.
          </h2>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-ink-foreground/85 sm:text-lg">
            Our yard is on Old Nairobi Road, along the Nakuru–Nairobi highway, next to Shiners Girls High School. Walk
            in Monday to Friday, 7:30am to 5pm, or Saturday, 7:30am to 1pm.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[4px] border border-ink-foreground/15 p-5">
              <p className="flex items-center gap-2 font-semibold">
                <Clock className="size-5 text-accent" aria-hidden="true" /> Opening hours
              </p>
              <dl className="mt-3 space-y-1.5 text-[15px]">
                {[
                  ["Mon – Fri", site.hoursRows[0]?.time],
                  ["Saturday", site.hoursRows[5]?.time],
                  ["Sunday", site.hoursRows[6]?.time],
                ].map(([d, t]) => (
                  <div key={d} className="flex justify-between gap-4">
                    <dt className="text-ink-foreground/80">{d}</dt>
                    <dd className="font-medium tabular-nums">{t}</dd>
                  </div>
                ))}
              </dl>
              <OpenNow dark className="mt-3" />
            </div>

            <div className="rounded-[4px] border border-ink-foreground/15 p-5">
              <p className="flex items-center gap-2 font-semibold">
                <Truck className="size-5 text-accent" aria-hidden="true" /> Delivery or collection
              </p>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink-foreground/85">
                <li>Nakuru town is our confirmed local delivery area.</li>
                <li>Elsewhere, send your site location and load size and we confirm cost and lead time.</li>
                <li>Prefer to collect? Choose collection when you ask for a quote.</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("directions_clicked", { source_page: "/" })}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-accent px-5 text-[15px] font-semibold text-accent-foreground transition-[filter,transform] duration-150 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98] motion-reduce:active:scale-100"
            >
              <Navigation className="size-5" aria-hidden="true" /> Get directions
              <span className="sr-only"> (opens Google Maps)</span>
            </a>
            <WhatsAppButton
              message={"Hello Midrift, can you deliver to my site?\nSite location:\nProduct and load size:\nDate needed:"}
              label="Check delivery on WhatsApp"
              zone="home-yard"
              dark
            />
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm text-ink-foreground/75">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {site.location}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {delivery && (
            <figure className="overflow-hidden rounded-[4px]">
              <img
                src={delivery.image}
                alt="Cabro offloaded from the delivery truck at an estate site in Nakuru County"
                loading="lazy"
                decoding="async"
                className="aspect-4/3 w-full object-cover"
              />
              <figcaption className="bg-ink-foreground/5 px-4 py-3 text-sm text-ink-foreground/80">
                {delivery.name}, {delivery.location}
              </figcaption>
            </figure>
          )}
          <div className="rounded-[4px] border border-ink-foreground/15 p-5">
            <p className="font-display text-xl font-bold">Buying by the lorry-load?</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-foreground/85">
              Contractors, developers, hardware stores and distributors work with us on bulk pricing, scheduled
              production and repeat supply.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6">
              <Link to="/bulk-wholesale" className={cn(arrowLink, "text-ink-foreground decoration-ink-foreground/30 focus-visible:outline-accent")}>
                Trade & bulk pricing <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link to="/delivery" className={cn(arrowLink, "text-ink-foreground decoration-ink-foreground/30 focus-visible:outline-accent")}>
                Delivery areas <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
