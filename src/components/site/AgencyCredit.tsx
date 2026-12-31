import { Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

/** Official Enterprise Tech website — the single destination for every agency link. */
export const AGENCY_NAME = "Enterprise Technologies";
export const AGENCY_URL = "https://www.enterprisetechnologiessolutions.com/";
export const AGENCY_WHATSAPP = "https://wa.me/254181375694?text=" + encodeURIComponent("Hello Enterprise Technologies, I saw the Midrift Concrete Works website and I'd like a website like it.");

type Placement = "footer" | "agency_cta" | "menu" | "homepage" | "contact" | "case_study";

function onAgencyClick(placement: Placement) {
  track("agency_attribution_click", { placement, agency: AGENCY_NAME });
}

/** Base link: new tab, nofollow, accessible label. */
export function AgencyLink({
  placement,
  className,
  children,
  label,
}: {
  placement: Placement;
  className?: string;
  children: React.ReactNode;
  label?: string;
}) {
  return (
    <a
      href={AGENCY_URL}
      target="_blank"
      rel="noopener noreferrer nofollow"
      aria-label={label ?? `${AGENCY_NAME} (opens in a new tab)`}
      onClick={() => onAgencyClick(placement)}
      className={cn("transition-colors", className)}
    >
      {children}
    </a>
  );
}

/** Static developer mark (no animation). */
export function AgencyDeveloperIcon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-current/25",
        className,
      )}
      aria-hidden="true"
    >
      <Code2 className="size-4" strokeWidth={1.8} />
    </span>
  );
}

/** The single sitewide developer credit: one small line in the footer. */
export function AgencyAttribution({ className }: { className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-2 text-[13px]", className)}>
      <span>Built by</span>
      <AgencyLink
        placement="footer"
        label={`Built by ${AGENCY_NAME} (opens in a new tab)`}
        className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-ink-foreground"
      >
        {AGENCY_NAME}
      </AgencyLink>
      <span aria-hidden="true">·</span>
      <a
        href={AGENCY_WHATSAPP}
        target="_blank"
        rel="noopener noreferrer nofollow"
        onClick={() => onAgencyClick("footer")}
        aria-label="WhatsApp Enterprise Technologies on +254 181 375 694 (opens WhatsApp)"
        className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink-foreground"
      >
        WhatsApp +254 181 375 694
      </a>
    </p>
  );
}

/**
 * Retired: the full-width agency band sat where buyers decide to contact
 * Midrift (copy.md 3.1 #3). Only the footer credit remains.
 */
export function AgencyCTA() {
  return null;
}

/** Retired: the menu no longer carries an agency signature. */
export function AgencyMenuSignature() {
  return null;
}
