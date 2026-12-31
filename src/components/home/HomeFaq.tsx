import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Heading, Wrap, sectionY } from "./shared";

/**
 * copy.md 4.1 FAQ. Every answer comes from repo facts (site.ts hours and
 * address, DeliveryMap zone, QuoteDialog collection option, ready-mix grades).
 * The same list feeds the FAQPage JSON-LD in the home route's head().
 */
export const homeFaqs = [
  {
    q: "Where is your yard?",
    a: "Old Nairobi Road, Nakuru, along the Nakuru–Nairobi highway, next to Shiners Girls High School.",
  },
  {
    q: "When are you open?",
    a: "Monday to Friday, 7:30am to 5pm. Saturday, 7:30am to 1pm. Closed on Sunday.",
  },
  {
    q: "Do you deliver?",
    a: "Yes. Nakuru town is our confirmed local delivery area. For other locations, send your site location and load size and we confirm cost and lead time.",
  },
  {
    q: "Can I collect from the yard?",
    a: "Yes. Choose \"I'll collect from the yard\" when you request a quote.",
  },
  {
    q: "Why don't you show prices?",
    a: "Price depends on the product, quantity and delivery distance, so every order gets a written quotation. WhatsApp us the details and we reply with a price.",
  },
  {
    q: "Can you make custom sizes or shapes?",
    a: "Yes. We develop custom moulds and run production to the agreed specification.",
  },
  {
    q: "Do you supply ready-mix concrete?",
    a: "Yes, from C15 to C35 and above. Send the grade, volume, slump and pour date.",
  },
  {
    q: "What is the minimum order?",
    a: "It depends on the product and delivery location. Tell us what you need and we'll confirm.",
  },
] as const;

export const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/** Native <details> accordion: works without JS, keyboard and screen-reader friendly. */
export function HomeFaq({ className }: { className?: string }) {
  return (
    <section id="faq" aria-labelledby="home-faq-title" className={cn("scroll-mt-32 bg-concrete", sectionY, className)}>
      <Wrap className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <Heading id="home-faq-title" eyebrow="Questions" title="Before you order." className="lg:sticky lg:top-36 lg:self-start" />
        <ul className="mt-8 divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-card lg:mt-0">
          {homeFaqs.map((f) => (
            <li key={f.q}>
              <details className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-lg font-bold leading-snug lg:px-7 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown
                    className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[68ch] px-5 pb-5 text-[16px] lg:px-7 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
