import { UserRound } from "lucide-react";
import type { TeamMember } from "@/data/team";

/**
 * Team card: photograph (or a neutral placeholder), name when verified,
 * position and a short professional bio. No contact details.
 * `featured` lays the photo beside the text from tablet up.
 */
export function TeamCard({ member, featured = false }: { member: TeamMember; featured?: boolean }) {
  const heading = member.name ?? member.position;
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[4px] border border-hairline bg-card ${
        featured ? "sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]" : ""
      }`}
    >
      <div className="relative overflow-hidden bg-concrete">
        {member.photo ? (
          <img
            src={member.photo}
            alt={`${member.name ?? member.position}, ${member.position} at Midrift Concrete Works, Nakuru`}
            loading="lazy"
            decoding="async"
            className={`aspect-4/5 w-full object-cover object-top transition-transform duration-400 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.03] ${
              featured ? "sm:h-full" : ""
            }`}
          />
        ) : (
          <div className="flex aspect-4/3 w-full flex-col items-center justify-center gap-3 px-6 text-center sm:h-full">
            <span className="flex size-14 items-center justify-center rounded-full border border-hairline bg-background text-accent-ink">
              <UserRound className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-muted-foreground">Team photo coming soon</span>
          </div>
        )}
      </div>
      <div className={`flex flex-1 flex-col gap-2 p-6 ${featured ? "sm:justify-center md:p-10" : ""}`}>
        <h3 className={`font-display font-bold tracking-tight ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>
          {heading}
        </h3>
        {member.name && (
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-ink">{member.position}</p>
        )}
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{member.bio}</p>
      </div>
    </article>
  );
}
