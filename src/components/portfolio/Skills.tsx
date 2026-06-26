import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { skillGroups } from "./data/skillGroups";

export function Skills() {
  return (
    <section className="relative bg-card/40 py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          id="skills"
          eyebrow="02 — Skill set"
          title="A modern, full-stack toolbox."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-border bg-background p-6 transition-colors hover:border-accent/40"
              >
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-accent transition-transform group-hover:rotate-6">
                  <g.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground transition-colors group-hover:border-primary/30"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
                {/* <Sparkles className="absolute -bottom-4 -right-4 h-24 w-24 text-primary/5 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110" /> */}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
