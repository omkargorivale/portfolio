import { Reveal } from "./Reveal";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";

export function SectionLabel({
  eyebrow,
  title,
  desc,
  id,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  id: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-12 max-w-2xl"
      id={id}
    >
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span className="h-px w-8 bg-accent" />
        {eyebrow}
      </div>
      <h2 className="font-display mt-4 text-4xl sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {desc && <p className="mt-4 text-muted-foreground sm:text-lg">{desc}</p>}
    </motion.div>
  );
}
