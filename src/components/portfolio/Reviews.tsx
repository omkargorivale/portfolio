import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { reviews } from "./data/reviews";

export function Reviews() {
  return (
    <section className="scroll-mt-24 bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          id="reviews"
          eyebrow="04 — Reviews"
          title="Kind words from the people I build with."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative flex flex-col rounded-2xl border border-border bg-card p-6"
            >
              <Quote
                className="absolute right-5 top-5 text-accent/30"
                size={28}
              />
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} size={14} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-foreground/85">
                "{r.quote}"
              </blockquote>
              <figcaption className="relative mt-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 rounded-full rounded-full bg-foreground text-background  items-center justify-center text-sm font-semibold ">
                  {r.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div>
                  <div className="text-sm font-medium">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </figcaption>
              {/* <figcaption className="mt-6 border-t border-border pt-4">
                <div className="font-medium">{r.name}</div>
                <div className="text-sm text-muted-foreground">{r.role}</div>
              </figcaption> */}
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
