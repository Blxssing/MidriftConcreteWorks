import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

/** "7:30 AM" -> minutes after midnight. */
function toMinutes(t: string): number | null {
  const m = /(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(t);
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3]!.toUpperCase() === "PM") h += 12;
  return h * 60 + Number(m[2]);
}

function shortTime(t: string) {
  return t.replace(/:00/, "").replace(/\s*(AM|PM)/i, (_, p: string) => p.toLowerCase());
}

/** Opening state from the real hours in site.hoursRows, in Nairobi time. */
function yardStatus(now: Date): { open: boolean; text: string } | null {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value;
  const hour = Number(parts.find((p) => p.type === "hour")?.value);
  const minute = Number(parts.find((p) => p.type === "minute")?.value);
  const dayIndex = DAYS.findIndex((d) => d === weekday);
  if (dayIndex < 0 || Number.isNaN(hour)) return null;
  const mins = hour * 60 + minute;

  const rowFor = (i: number) => {
    const row = site.hoursRows.find((r) => r.day === DAYS[i % 7]);
    if (!row) return null;
    const [o, c] = row.time.split("–").map((s) => s.trim());
    const open = o ? toMinutes(o) : null;
    const close = c ? toMinutes(c) : null;
    return open !== null && close !== null ? { open, close, openText: o!, closeText: c! } : null;
  };

  const today = rowFor(dayIndex);
  if (today && mins >= today.open && mins < today.close) {
    return { open: true, text: `Open now · closes ${shortTime(today.closeText)}` };
  }
  if (today && mins < today.open) {
    return { open: false, text: `Closed now · opens ${shortTime(today.openText)} today` };
  }
  for (let k = 1; k <= 7; k++) {
    const next = rowFor(dayIndex + k);
    if (next) {
      const label = k === 1 ? "tomorrow" : DAYS[(dayIndex + k) % 7];
      return { open: false, text: `Closed now · opens ${label} ${shortTime(next.openText)}` };
    }
  }
  return null;
}

/**
 * Live "Open now / Closed now" pill. Rendered only after hydration (the
 * server can't know the visitor's moment), so there is no hydration mismatch.
 */
export function OpenNow({ dark, className }: { dark?: boolean; className?: string }) {
  const [status, setStatus] = useState<ReturnType<typeof yardStatus>>(null);

  useEffect(() => {
    const update = () => setStatus(yardStatus(new Date()));
    update();
    const t = window.setInterval(update, 60_000);
    return () => window.clearInterval(t);
  }, []);

  if (!status) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-sm font-medium",
        dark ? "text-ink-foreground" : "text-foreground",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-2.5 rounded-full", status.open ? "bg-whatsapp" : "bg-muted-foreground")}
      />
      {status.text}
    </span>
  );
}
