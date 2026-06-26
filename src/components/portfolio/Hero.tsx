import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "./Reveal";
import { heroStats } from "./data/stats";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32"
    >
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-32 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Open to senior full-stack roles · Navi Mumbai
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display mt-6 text-5xl leading-[1.05] sm:text-7xl md:text-[88px]"
        >
          Building products that{" "}
          <span className="relative inline-block">
            <em className="italic text-accent">scale gracefully</em>
            <motion.svg
              viewBox="0 0 200 12"
              className="absolute -bottom-2 left-0 w-full"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <motion.path
                d="M2 8 Q 100 -2 198 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-accent"
              />
            </motion.svg>
          </span>
          <br />
          for the people who use them.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mx-auto mt-7 max-w-2xl text-base text-muted-foreground sm:text-lg"
        >
          I'm{" "}
          <span className="font-medium text-foreground">Omkar Gorivale</span> —
          a Full-Stack Developer with 3.5+ years shipping web, mobile and
          desktop apps for{" "}
          <span className="font-medium text-foreground">Samsung</span> &{" "}
          <span className="font-medium text-foreground">Lenovo</span>, serving
          20,000+ users across 50+ countries.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:scale-[1.02] hover:bg-accent"
          >
            See selected work
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:rotate-45"
            />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium transition-all hover:border-accent hover:text-accent"
          >
            <Mail size={16} />
            Get in touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4"
        >
          {[
            { k: "3.5+", v: "Years experience" },
            { k: "20k+", v: "Users served" },
            { k: "50+", v: "Countries reached" },
            { k: "6+", v: "Enterprise projects" },
          ].map((s) => (
            <div key={s.v} className="bg-background p-5">
              <div className="font-display text-3xl text-foreground sm:text-4xl">
                {s.k}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
