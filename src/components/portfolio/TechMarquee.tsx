import { MARQUEE } from "./data/techStack";

export function TechMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-border bg-secondary/40 py-5">
      <div className="flex marquee whitespace-nowrap">
        {[...MARQUEE, ...MARQUEE].map((t, i) => (
          <span
            key={i}
            className="mx-6 flex items-center gap-6 font-display text-2xl "
          >
            {t}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
