import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { projects } from "./data/projects";

export function Projects() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          id="projects"
          eyebrow="03 — Selected work"
          title={"Things I've shipped\nthat moved the needle."}
        />

        <div className="space-y-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.04}>
              <motion.article
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition-colors hover:border-accent/40 md:p-10"
              >
                <div className="flex flex-col gap-8 md:flex-row md:items-stretch">
                  <div className="md:w-1/2">
                    <div
                      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${p.accent} border border-border`}
                    >
                      <img
                        src={p.image}
                        alt={`${p.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" /> */}
                    </div>
                  </div>
                  <div className="flex flex-col md:w-1/2">
                    <div className="mb-2 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
                      <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">
                        {p.client}
                      </span>
                      <span>0{i + 1}</span>
                    </div>
                    <h3 className="font-display text-3xl md:text-4xl">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-lg text-foreground/90">
                      {p.impact}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {p.body}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {p.metrics.map((m) => (
                        <div
                          key={m.v}
                          className="rounded-2xl border border-border bg-background p-4 transition-colors group-hover:border-accent/30"
                        >
                          <div className="font-display text-3xl text-primary">
                            {m.k}
                          </div>
                          <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                            {m.v}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:text-primary" />
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
