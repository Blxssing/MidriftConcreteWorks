import { Link } from "@tanstack/react-router";
import { ArrowRight, PenLine, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";
import { solutions } from "@/data/solutions";
import { team } from "@/data/team";
import { Eyebrow, Heading, Wrap, arrowLink, sectionY } from "./shared";

const featured = ["Director", "Sales Manager", "Engineer"];

const outlineBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-foreground/25 bg-background px-5 text-[15px] font-semibold transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export function PeopleAndReviews({ className }: { className?: string }) {
  const people = featured.flatMap((role) => team.filter((m) => m.active && m.name && m.position === role).slice(0, 1));

  return (
    <section id="serve" aria-labelledby="home-serve-title" className={cn("scroll-mt-32", sectionY, className)}>
      <Wrap>
        <Heading
          id="home-serve-title"
          eyebrow="Who we serve"
          title="Built for the people who build."
          lead="From one driveway to a county road programme, we plan supply around the buyer."
        />
        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <li key={s.slug} className="bg-card">
              <Link
                to="/solutions/$slug"
                params={{ slug: s.slug }}
                className="group flex h-full min-h-11 items-start justify-between gap-4 p-5 lg:p-7 transition-colors hover:bg-background focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
              >
                <span>
                  <span className="block font-display text-lg font-bold leading-tight">{s.name}</span>
                  <span className="mt-1 block text-[15px] text-muted-foreground">{s.headline}</span>
                </span>
                <ArrowRight
                  className="mt-1 size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-2">
          {/* Team snapshot */}
          <div className="rounded-2xl border border-hairline bg-card p-6 sm:p-8 lg:p-10">
            <Eyebrow>Our people</Eyebrow>
            <h2 className="display-2 mt-3 text-balance">Talk to the people who make it.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
              Midrift is led by Director Dr Joseph Wanjohi. Sales Manager Caleb handles quotations, and our engineer
              John advises on specifications and installation.
            </p>
            {people.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-4">
                {people.map((m) => (
                  <li key={m.position} className="flex items-center gap-3">
                    {m.photo && (
                      <img
                        src={m.photo}
                        alt={`${m.name}, ${m.position}`}
                        loading="lazy"
                        decoding="async"
                        className="size-14 rounded-full object-cover"
                      />
                    )}
                    <span className="text-sm leading-tight">
                      <span className="block font-semibold">{m.name}</span>
                      <span className="text-muted-foreground">{m.position}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <Link to="/team" className={cn(arrowLink, "mt-5")}>
              Meet the team <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Reviews: link only, no invented quotes or ratings */}
          <div id="reviews" className="scroll-mt-32 rounded-2xl border border-hairline bg-card p-6 sm:p-8 lg:p-10">
            <Eyebrow>Reviews</Eyebrow>
            <h2 className="display-2 mt-3 text-balance">Read what customers say on Google.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
              Every review on our Google profile is left by a real Google account. Bought from us before? A short,
              honest review helps other builders find us.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={site.reviewsUrl} target="_blank" rel="noopener noreferrer" className={cn(outlineBtn, "bg-ink text-ink-foreground hover:bg-ink/90")}>
                <Star className="size-5" aria-hidden="true" /> Read our Google reviews
                <span className="sr-only"> (opens Google Maps)</span>
              </a>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={outlineBtn}>
                <PenLine className="size-5" aria-hidden="true" /> Leave a review
                <span className="sr-only"> (opens Google Maps)</span>
              </a>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
