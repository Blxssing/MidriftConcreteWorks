import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { categories } from "@/data/products";
import { tourChapters, type TourChapter } from "@/data/tour";
import { arrowLink } from "./shared";

const vars = (v: Record<`--${string}`, number>) => v as CSSProperties;

function Chapter({ chapter, index }: { chapter: TourChapter; index: number }) {
  const { slug, heading, line, button, photos } = chapter;
  const middle = (photos.length - 1) / 2;
  const target = { to: "/products/$category", params: { category: slug } } as const;

  return (
    <section className="tour-chapter" aria-labelledby={`tour-${slug}`}>
      <div className="tour-stage">
        <div className="tour-text">
          <p className="tour-count">
            <span>
              {index + 1} of {tourChapters.length}
            </span>
            <span className="tour-keep" aria-hidden="true">
              Keep scrolling <ArrowDown />
            </span>
          </p>
          <h3 id={`tour-${slug}`} className="tour-heading">
            {heading.split(" ").map((word, i) => (
              <span key={word} style={vars({ "--w": i })}>
                {i > 0 && " "}
                {word}
              </span>
            ))}
          </h3>
          <p className="tour-line">{line}</p>
        </div>

        {/* The photos open the same page as the button, so the keyboard only stops at the button. */}
        <Link {...target} tabIndex={-1} className="tour-deck">
          <span className="tour-cards" style={vars({ "--n": photos.length })}>
            {photos.map((photo, i) => (
              <span
                key={photo.src}
                className="tour-card"
                style={vars({ "--p": i - middle, "--i": i })}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  style={photo.focus ? { objectPosition: photo.focus } : undefined}
                />
                {photo.example && (
                  <span className="tour-example" aria-hidden="true">
                    Example photo
                  </span>
                )}
              </span>
            ))}
            <span className="tour-tag" aria-hidden="true">
              Tap here
            </span>
          </span>
        </Link>

        <Link {...target} className="tour-button">
          {button} <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

/** Scroll introduction to every product family. The motion lives in tour.css. */
export function ProductTour({ id, skipTo }: { id: string; skipTo: string }) {
  const total = categories.reduce((n, c) => n + c.products.length, 0);

  return (
    <section id={id} className="tour" aria-labelledby="tour-title">
      <div className="tour-intro">
        <h2 id="tour-title" className="display-2">
          Scroll down to see what we make in our own yard.
        </h2>
        <a href={`#${skipTo}`} className={arrowLink}>
          Skip this introduction
        </a>
      </div>

      {tourChapters.map((chapter, i) => (
        <Chapter key={chapter.slug} chapter={chapter} index={i} />
      ))}

      <div className="tour-intro">
        <p className="tour-line">We also mix fresh concrete and deliver it to your site.</p>
        <div className="tour-links">
          <Link to="/ready-mix" className={arrowLink}>
            See ready-mix concrete <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link to="/products" className={arrowLink}>
            View all {total} products <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
