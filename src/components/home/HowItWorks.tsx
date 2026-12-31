import { cn } from "@/lib/utils";
import { CallLink, Heading, QuoteButton, WhatsAppButton, Wrap, homeMessage, sectionY } from "./shared";
import { QuoteStarter } from "./QuoteStarter";

/** copy.md 4.1 "How ordering works" (four steps, based on the thank-you page). */
const steps = [
  {
    n: "01",
    title: "Tell us what you need",
    body: "Product, quantity, site location and when you need it. WhatsApp, call or the quote form.",
  },
  {
    n: "02",
    title: "Get a written quotation",
    body: "Unit price, lead time and delivery cost, with a reference number.",
  },
  {
    n: "03",
    title: "We schedule production and loading",
    body: "Your order is booked into the yard programme.",
  },
  {
    n: "04",
    title: "Delivered or collected",
    body: "We deliver to site, or you collect from Old Nairobi Road.",
  },
];

export function HowItWorks({ className }: { className?: string }) {
  return (
    <section id="order" aria-labelledby="home-order-title" className={cn("scroll-mt-32", sectionY, className)}>
      <Wrap className="lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
        <div>
          <Heading id="home-order-title" eyebrow="How to order" title="Four steps from message to site." />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {steps.map((s) => (
              <li key={s.n} className="rounded-xl border border-hairline bg-card p-5 lg:p-6">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-ink font-mono text-sm font-semibold text-ink-foreground">
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold leading-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <WhatsAppButton message={homeMessage} label="Start on WhatsApp" zone="home-order" />
            <QuoteButton zone="home-order" className="lg:hidden" />
            <CallLink className="sm:ml-2" />
          </div>
        </div>

        {/* Desktop: inline quote starter beside the steps */}
        <div className="hidden lg:block">
          <QuoteStarter headingLevel="h3" className="sticky top-36" />
        </div>
      </Wrap>
    </section>
  );
}
