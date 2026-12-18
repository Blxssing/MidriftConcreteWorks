import { cn } from "@/lib/utils";
import { CallLink, QuoteButton, WhatsAppButton, Wrap, homeMessage, sectionY } from "./shared";

/** copy.md 4.1 "Final CTA band": WhatsApp, written quote, call. */
export function FinalCta({ className }: { className?: string }) {
  return (
    <section aria-labelledby="home-cta-title" className={cn("bg-ink text-ink-foreground", sectionY, className)}>
      <Wrap className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="home-cta-title" className="display-2 text-balance">
            Tell us what you're building.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-foreground/85 sm:text-lg">
            Send the product, quantity and site location. We reply with a written quotation.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <WhatsAppButton message={homeMessage} zone="home-cta" dark />
          <QuoteButton zone="home-cta" variant="amber" dark />
          <CallLink dark prefix="Call" className="sm:ml-2" />
        </div>
      </Wrap>
    </section>
  );
}
