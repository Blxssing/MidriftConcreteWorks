import { MapPin, Clock, Navigation } from "lucide-react";
import { site } from "@/data/site";

/** Landmark from the home page and the copy fact sheet. */
export const YARD_LANDMARK = "Along the Nakuru–Nairobi highway, next to Shiners Girls High School.";

const directionsBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-ink-foreground transition duration-150 hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100";

function HoursList() {
  return (
    <ul className="mt-3 space-y-1.5 text-sm">
      {site.hoursRows.map((r) => (
        <li key={r.day} className="flex justify-between gap-8 sm:max-w-72">
          <span className="text-muted-foreground">{r.day}</span>
          <span className="font-semibold tabular-nums">{r.time}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Embedded Google Map of the Midrift yard with the address, landmark, opening
 * hours and a real "Get directions" link to Google Maps.
 */
export function LocationMap() {
  return (
    <div className="overflow-hidden rounded-2xl border border-hairline bg-card">
      <iframe
        title="Map of Midrift Concrete Works, Old Nairobi Road, Nakuru"
        src={site.mapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-[280px] w-full border-0 md:h-[400px]"
      />
      <div className="grid gap-8 p-6 md:grid-cols-[1fr_auto] md:items-start md:p-8">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="eyebrow">Yard and office</p>
            <p className="mt-3 flex items-start gap-2 text-[15px] font-semibold">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
              {site.location}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{YARD_LANDMARK}</p>
          </div>
          <div>
            <p className="eyebrow flex items-center gap-2">
              <Clock className="size-4 text-accent-ink" aria-hidden="true" /> Opening hours
            </p>
            <HoursList />
          </div>
        </div>
        <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={directionsBtn}>
          <Navigation className="size-4" aria-hidden="true" /> Get directions
        </a>
      </div>
    </div>
  );
}

/**
 * Compact "Visit us" block (no map embed) for About, Team and similar pages:
 * address, landmark, hours and a Google Maps directions link.
 */
export function VisitYard({ title = "Visit the yard" }: { title?: string }) {
  return (
    <div className="grid gap-8 rounded-2xl border border-hairline bg-card p-6 md:grid-cols-[1.2fr_1fr] md:p-8 lg:p-10 lg:grid-cols-[1.2fr_1fr_auto] lg:items-start">
      <div>
        <p className="eyebrow">Visit us</p>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
        <p className="mt-3 flex items-start gap-2 text-[15px] font-semibold">
          <MapPin className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
          {site.location}
        </p>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {YARD_LANDMARK} See the stock before you order.
        </p>
      </div>
      <div>
        <p className="eyebrow flex items-center gap-2">
          <Clock className="size-4 text-accent-ink" aria-hidden="true" /> Opening hours
        </p>
        <HoursList />
      </div>
      <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={`${directionsBtn} md:col-span-2 lg:col-span-1`}>
        <Navigation className="size-4" aria-hidden="true" /> Get directions
      </a>
    </div>
  );
}
