import { Clock, Factory, FileText, Truck } from "lucide-react";
import heroImg from "@/assets/hero-yard.jpg";
import heroImgSm from "@/assets/hero-yard-sm.jpg";
import { CallLink, QuoteButton, WhatsAppButton, Wrap, homeMessage } from "./shared";
import { QuoteStarter } from "./QuoteStarter";
import { OpenNow } from "./OpenNow";

/** copy.md 4.1 hero trust row; every item is on the fact sheet. */
const trust = [
  { icon: Factory, text: "Made in our own yard" },
  { icon: FileText, text: "Quoted in writing" },
  { icon: Truck, text: "Delivery or collection" },
  { icon: Clock, text: "Open Mon–Sat" },
] as const;

export function HomeHero() {
  return (
    <section aria-labelledby="home-hero-title" className="relative bg-ink text-ink-foreground">
      <div className="lg:grid lg:min-h-[min(760px,calc(100svh-80px))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* Photo: full colour, static, LCP. Top strip on phone/tablet, right half (bleeding to edge) on desktop. */}
        <figure className="relative lg:order-2">
          <img
            src={heroImg}
            srcSet={`${heroImgSm} 900w, ${heroImg} 1400w`}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt="Pallets of precast concrete paving blocks in the Midrift production yard"
            width={1400}
            height={792}
            fetchPriority="high"
            decoding="async"
            className="aspect-[16/10] max-h-[38svh] w-full object-cover sm:aspect-[16/7] sm:max-h-none lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent lg:hidden"
          />
        </figure>

        {/* Copy */}
        <div className="lg:order-1 lg:flex lg:items-center">
          <Wrap className="py-8 sm:py-12 lg:ml-auto lg:mr-0 lg:max-w-[640px] lg:py-20 lg:pr-12 xl:pr-16">
            <div className="sm:grid sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:gap-8 lg:block">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                  Precast concrete manufacturer · Old Nairobi Road, Nakuru
                </p>
                {/* Plain H1: fully rendered in the server HTML, never hidden or animated. */}
                <h1
                  id="home-hero-title"
                  className="display-1 mt-4 text-balance text-[2.25rem]! leading-[1.02]! sm:text-[2.75rem]! lg:text-[3.5rem]! xl:text-[4rem]!"
                >
                  Cabro, blocks, T-beams and culverts, made in our own Nakuru yard.
                </h1>
                <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-ink-foreground/85 sm:text-lg lg:text-xl">
                  We make 40 precast products and supply ready-mix concrete. Send us the product, quantity and site
                  location, and we reply with a written quotation showing lead time and delivery cost.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <WhatsAppButton message={homeMessage} zone="home-hero" dark className="sm:px-6" />
                  <QuoteButton zone="home-hero" variant="outline" dark className="sm:px-6" />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
                  <CallLink dark />
                  <OpenNow dark />
                </div>

                <ul className="mt-7 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 sm:max-w-xl" aria-label="Why buy from Midrift">
                  {trust.map(({ icon: Icon, text }) => (
                    <li
                      key={text}
                      className="flex items-center gap-2.5 rounded-[4px] border border-ink-foreground/15 bg-ink-foreground/5 px-3 py-2.5 text-sm font-medium leading-snug"
                    >
                      <Icon className="size-4 shrink-0 text-accent" aria-hidden="true" />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tablet only: compact quote starter in the 40% column */}
              <div className="hidden sm:block lg:hidden">
                <QuoteStarter headingLevel="h2" />
              </div>
            </div>
          </Wrap>
        </div>
      </div>
    </section>
  );
}
