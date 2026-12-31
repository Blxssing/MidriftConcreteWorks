import { Clock, Factory, FileText, Truck } from "lucide-react";
import heroImg from "@/assets/yard-tbeams.webp";
import heroImgWide from "@/assets/yard-tbeams-wide.webp";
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
    <section aria-labelledby="home-hero-title" className="bg-concrete">
      <div className="mx-auto max-w-[80rem] lg:grid lg:min-h-[min(720px,calc(100svh-80px))] lg:grid-cols-2">
        {/* Photo: full colour, static, LCP. Rounded block above the copy on phone/tablet, right half on desktop. */}
        <figure className="px-4 pt-4 sm:px-6 sm:pt-6 lg:relative lg:order-2 lg:py-8 lg:pl-0 lg:pr-8">
          <picture>
            <source media="(min-width: 1024px)" srcSet={heroImg} width={1080} height={1260} />
            <img
              src={heroImgWide}
              alt="A Midrift team member checking T-beams in the yard in Nakuru"
              width={900}
              height={600}
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/10] max-h-[38svh] w-full rounded-2xl object-cover object-top sm:aspect-[16/7] sm:max-h-none lg:aspect-auto lg:h-full lg:max-h-[44rem] lg:object-center"
            />
          </picture>
        </figure>

        {/* Copy */}
        <div className="lg:order-1 lg:flex lg:items-center">
          <Wrap className="py-8 sm:py-12 lg:py-12 lg:pr-12 xl:pr-16">
            <div className="sm:grid sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:gap-8 lg:block">
              <div>
                {/* Plain H1: fully rendered in the server HTML, never hidden or animated. */}
                <h1
                  id="home-hero-title"
                  className="display-1 text-balance text-[2.25rem]! leading-[1.02]! sm:text-[2.75rem]! lg:text-[3.5rem]! xl:text-[4rem]!"
                >
                  Cabro, blocks, <span className="whitespace-nowrap">T-beams</span> and culverts, made in our own Nakuru yard.
                </h1>
                <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
                  We make 40 precast products and supply ready-mix concrete. Send us the product, quantity and site
                  location, and we reply with a written quotation showing lead time and delivery cost.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <WhatsAppButton message={homeMessage} zone="home-hero" className="sm:px-6" />
                  <QuoteButton zone="home-hero" variant="outline" className="sm:px-6" />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
                  <CallLink />
                  <OpenNow />
                </div>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Why buy from Midrift">
                  {trust.map(({ icon: Icon, text }) => (
                    <li
                      key={text}
                      className="flex items-center gap-1.5 rounded-full border border-hairline bg-card px-3 py-2 text-[13px] sm:px-3.5 sm:text-sm font-medium leading-snug"
                    >
                      <Icon className="size-4 shrink-0 text-accent-ink" aria-hidden="true" />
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
