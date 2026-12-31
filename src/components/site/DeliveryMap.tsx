import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import { FileText, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/site";
import { useQuote } from "./QuoteProvider";

/**
 * Confirmed delivery service areas only. Add an entry here once an area has been
 * verified by the logistics desk — nothing is shown on the map that is not confirmed.
 */
export const serviceAreas = [
  {
    name: "Nakuru (yard and town)",
    note: "Our production yard on Old Nairobi Road — same-day loading and local delivery.",
    lat: -0.3031,
    lng: 36.08,
    radiusKm: 15,
  },
];

const CENTER: [number, number] = [-0.3031, 36.08];
/** Brand amber fill with a dark-amber outline (Leaflet needs literal colours). */
const ZONE_STROKE = "#9a5f12";
const ZONE_FILL = "#f2b13a";

export const deliveryWhatsAppMessage = "Hello Midrift, can you deliver to … ? Products: …";

const btn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100";

/**
 * Interactive map of confirmed delivery service areas (OpenStreetMap tiles, no API key).
 * Leaflet is imported lazily after hydration so it never ships in the SSR bundle.
 */
export function DeliveryMap() {
  const el = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const { openQuote } = useQuote();

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");
      if (cancelled || !el.current || mapRef.current) return;

      const map = L.map(el.current, { scrollWheelZoom: false }).setView(CENTER, 10);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap",
      }).addTo(map);

      for (const area of serviceAreas) {
        L.circle([area.lat, area.lng], {
          radius: area.radiusKm * 1000,
          color: ZONE_STROKE,
          weight: 2,
          fillColor: ZONE_FILL,
          fillOpacity: 0.25,
        })
          .addTo(map)
          .bindPopup(`<strong>${area.name}</strong><br/>${area.note}`);
      }

      mapRef.current = map;
      setTimeout(() => map.invalidateSize(), 80);
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="isolate overflow-hidden rounded-2xl border border-hairline bg-card">
      <div
        ref={el}
        role="application"
        aria-label="Interactive map showing Midrift's confirmed delivery service areas"
        className="h-[280px] w-full bg-concrete md:h-[400px]"
      />
      <div className="grid gap-6 p-6 md:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="eyebrow">Confirmed service areas</p>
          <ul className="mt-4 space-y-3">
            {serviceAreas.map((a) => (
              <li key={a.name} className="flex gap-3 text-[15px]">
                <span aria-hidden="true" className="mt-1.5 size-3 shrink-0 rounded-full border-2 border-[#9a5f12] bg-[#f2b13a]" />
                <span>
                  <span className="font-semibold">{a.name}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{a.note}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Outside these areas we deliver by arrangement. Send your site location and load size and we will confirm
            transport cost and lead time.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <a
            href={whatsappLink(deliveryWhatsAppMessage)}
            target="_blank"
            rel="noreferrer"
            className={`${btn} bg-whatsapp text-whatsapp-foreground hover:brightness-95`}
          >
            <MessageCircle className="size-5" aria-hidden="true" /> Check delivery to my site
          </a>
          <button
            type="button"
            onClick={() => openQuote({ product: "Delivery to site" })}
            className={`${btn} border border-hairline bg-background text-foreground hover:border-foreground`}
          >
            <FileText className="size-5" aria-hidden="true" /> Get a written quote
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeliveryMap;
