import { ChevronDown } from "lucide-react";

/** Native disclosure FAQ list: keyboard and screen-reader friendly with no script. */
export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  if (!faqs.length) return null;
  return (
    <div className="divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-card">
      {faqs.map((f, i) => (
        <details key={f.q} className="group" {...(i === 0 ? { open: true } : {})}>
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[16px] font-semibold leading-snug focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
            <h3 className="font-semibold">{f.q}</h3>
            <ChevronDown
              className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-[72ch] px-5 pb-5 text-[16px] leading-relaxed text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
