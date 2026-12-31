import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";
import { Heading, WhatsAppButton, Wrap, arrowLink, sectionY } from "./shared";

const picks = ["residential-home-driveway-paving", "tbeam-suspended-slab", "hexagonal-paving-yard"];

export function ProjectsPreview({ className }: { className?: string }) {
  const list = picks.flatMap((slug) => projects.filter((p) => p.slug === slug));
  const shown = list.length ? list : projects.slice(0, 3);

  return (
    <section id="projects" aria-labelledby="home-projects-title" className={cn("scroll-mt-32 bg-concrete", sectionY, className)}>
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <Heading id="home-projects-title" eyebrow="Projects" title="Recent supply in Nakuru County and the Rift Valley." />
          <Link to="/projects" className={arrowLink}>
            All projects <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <li key={p.slug} className={cn(i === 2 && "max-lg:hidden")}>
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-hairline bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <span className="block overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.name}: ${p.application}, ${p.location}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/3 w-full object-cover transition-transform duration-400 ease-out motion-reduce:transition-none pointer-fine:group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex flex-1 flex-col p-5 lg:p-6">
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-4" aria-hidden="true" /> {p.location}
                  </span>
                  <span className="mt-2 font-display text-lg font-bold leading-snug">{p.name}</span>
                  <span className="mt-1 text-[15px] text-muted-foreground">{p.application}</span>
                  <span className="mt-4 flex flex-wrap gap-1.5">
                    {p.productsSupplied.map((s) => (
                      <span key={s.label} className="rounded-full border border-hairline bg-background px-2.5 py-1 text-xs font-medium">
                        {s.label}
                      </span>
                    ))}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <WhatsAppButton
            message={"Hello Midrift, I saw your projects and I'd like a price for similar work.\nWhat I'm building:\nQuantity:\nSite location:"}
            label="Get a price for similar work"
            zone="home-projects"
          />
        </div>
      </Wrap>
    </section>
  );
}
