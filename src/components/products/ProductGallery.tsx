import { useState } from "react";
import { cn } from "@/lib/utils";
import { photoAlt } from "@/data/products";

type Photo = { image: string; note?: string | undefined };

/**
 * Main photo plus thumbnails. The first photo is the page's LCP image, so it
 * loads eagerly with high priority. Thumbnails swap the main photo.
 */
export function ProductGallery({ name, photos }: { name: string; photos: Photo[] }) {
  const [active, setActive] = useState(0);
  if (!photos.length) return null;
  const current = photos[active] ?? photos[0]!;
  return (
    <div>
      <figure className="overflow-hidden rounded-2xl border border-hairline bg-concrete">
        <img
          src={current.image}
          alt={photoAlt(name, current.note)}
          loading="eager"
          fetchPriority={active === 0 ? "high" : "auto"}
          decoding="async"
          width={1200}
          height={900}
          className="aspect-4/3 w-full object-cover"
        />
        {current.note ? (
          <figcaption className="border-t border-hairline bg-card px-5 py-3.5 text-[14px] text-muted-foreground">
            {current.note}
          </figcaption>
        ) : null}
      </figure>
      {photos.length > 1 ? (
        <ul className="mt-3 grid grid-cols-4 gap-3" aria-label={`${name} photos`}>
          {photos.map((p, i) => (
            <li key={p.image + i}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1} of ${photos.length}${p.note ? `: ${p.note}` : ""}`}
                aria-pressed={i === active}
                className={cn(
                  "block w-full overflow-hidden rounded-lg border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                  i === active ? "border-ink" : "border-transparent",
                )}
              >
                <img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={200}
                  height={150}
                  className="aspect-4/3 w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
