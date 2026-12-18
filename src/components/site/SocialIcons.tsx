import { Instagram, Facebook, Linkedin, Music2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

const iconMap: Record<string, LucideIcon> = {
  tiktok: Music2,
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
};

/** WhatsApp glyph (decorative; always pair it with a visible label or aria-label). */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn("size-5 shrink-0", className)}
      fill="currentColor"
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.44-5.02c0-5.21 4.24-9.45 9.46-9.45a9.4 9.4 0 0 1 6.68 2.77 9.39 9.39 0 0 1 2.77 6.69c0 5.21-4.25 9.45-9.46 9.45m8.05-17.5A11.3 11.3 0 0 0 12.04.67C5.77.67.66 5.77.66 12.05c0 2 .53 3.96 1.52 5.69L.57 23.6l6-1.57a11.36 11.36 0 0 0 5.47 1.39h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.33-8.05" />
    </svg>
  );
}

/** Renders only socials that have a real URL configured (TikTok today). */
export function SocialIcons({ className, invert }: { className?: string; invert?: boolean }) {
  const links = site.socials.filter((s) => s.href && s.href !== "#");
  if (!links.length) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((s) => {
        const Icon = iconMap[s.icon] ?? Music2;
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Midrift on ${s.label} (opens in a new tab)`}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-md border px-3.5 text-[14px] font-semibold transition-colors",
              invert
                ? "border-hairline-invert text-ink-foreground hover:border-ink-foreground/60"
                : "border-hairline bg-card text-foreground hover:border-foreground/50",
            )}
          >
            <Icon className="size-[18px]" aria-hidden="true" />
            <span>{s.label}</span>
          </a>
        );
      })}
    </div>
  );
}
