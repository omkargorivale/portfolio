import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Code2,
  Smartphone,
  Server,
  Database,
  Layers,
  Bot,
  Quote,
  Star,
  CheckCircle2,
  Send,
} from "lucide-react";

/* ---------------- Sub-components ---------------- */

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div id={id} className="mb-12 scroll-mt-24">
      <Reveal>
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {eyebrow}
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      {/* Decorative blobs */}
      <motion.div
        style={{ y }}
        aria-hidden
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl blob"
      />
      <motion.div
        style={{ y }}
        aria-hidden
        className="pointer-events-none absolute -right-20 top-40 h-[28rem] w-[28rem] rounded-full bg-accent/40 blur-3xl blob"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-muted-foreground">Available for new projects · Navi Mumbai</span>
          </div>
        </Reveal>

        <h1 className="font-display text-5xl leading-[0.95] sm:text-7xl md:text-8xl">
          {"Hi, I'm Omkar —".split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mr-3 inline-block"
            >
              {word}
            </motion.span>
          ))}
          <br />
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-baseline gap-3"
          >
            <span className="italic text-primary">a full-stack</span>
            <span>developer.</span>
          </motion.span>
        </h1>

        <Reveal delay={0.6}>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            I design and build scalable web, mobile, and desktop apps. Over the last{" "}
            <span className="text-foreground">3.5+ years</span> I've shipped enterprise platforms
            for <span className="text-foreground">Samsung</span> &{" "}
            <span className="text-foreground">Lenovo</span> serving{" "}
            <span className="text-foreground">20,000+ users</span> across 50+ countries.
          </p>
        </Reveal>

        <Reveal delay={0.7}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              View my work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-medium backdrop-blur transition-all hover:bg-secondary"
            >
              Get in touch
            </a>
          </div>
        </Reveal>

        {/* Stats strip */}
        <Reveal delay={0.8}>
          <div className="mt-20 grid grid-cols-2 gap-6 border-t border-border pt-10 sm:grid-cols-4">
            {[
              { n: "3.5+", l: "Years building" },
              { n: "20k+", l: "Users reached" },
              { n: "50+", l: "Countries served" },
              { n: "1M+", l: "Records synced" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="font-display text-4xl text-foreground">{s.n}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {s.l}
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Marquee ---------------- */

function TechMarquee() {
  const items = [
    "React.js",
    "Next.js",
    "Angular",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Ionic",
    "Electron",
    "Tailwind",
    "Socket.IO",
    "MySQL",
    "SQLite",
    "Jest",
    "Figma",
  ];
  return (
    <div className="border-y border-border bg-card/30 py-6 overflow-hidden">
      <div className="flex marquee whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span
            key={i}
            className="mx-6 inline-flex items-center gap-6 font-display text-2xl text-muted-foreground"
          >
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- About ---------------- */

function About() {
  const journey = [
    { year: "2021", title: "B.Sc. IT — graduated", body: "F.G. Naik College, Navi Mumbai · CGPA 7.5" },
    { year: "2022", title: "Joined Experience Commerce", body: "Started shipping enterprise web & mobile apps." },
    { year: "2023", title: "Samsung & Lenovo platforms", body: "Built offline-first systems serving 20k+ users." },
    { year: "2024", title: "AI-assisted workflows", body: "Adopted Copilot, Claude, Windsurf — +20% velocity." },
    { year: "2026", title: "Today", body: "3.5+ years in. Designing systems that scale gracefully." },
  ];
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel id="about" eyebrow="About" title={"Code is craft.\nI sweat the details."} />
        <div className="grid gap-16 md:grid-cols-5">
          <Reveal className="md:col-span-2">
            <div className="sticky top-28">
              <div className="relative h-72 w-full overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-accent via-card to-secondary grain">
                <div className="absolute inset-0 flex items-center justify-center font-display text-[14rem] leading-none text-primary/30">
                  O
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-border bg-card/80 p-4 backdrop-blur">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>Navi Mumbai, India</span>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Full-Stack Developer · Experience Commerce
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-3">
            <Reveal>
              <p className="text-xl leading-relaxed text-foreground/90">
                I'm a results-driven full-stack developer who enjoys turning gnarly enterprise
                problems into clean, performant products. From{" "}
                <span className="text-primary">offline-first mobile apps</span> for field engineers
                to <span className="text-primary">real-time event platforms</span> handling 2,000+
                concurrent users — I love the messy middle where design, performance, and reliability meet.
              </p>
            </Reveal>

            <div className="mt-12 space-y-6">
              {journey.map((j, i) => (
                <Reveal key={j.year} delay={i * 0.05}>
                  <div className="group flex gap-6 rounded-2xl border border-transparent p-4 transition-all hover:-translate-y-0.5 hover:border-border hover:bg-card">
                    <div className="font-display text-2xl text-primary">{j.year}</div>
                    <div>
                      <div className="font-medium">{j.title}</div>
                      <div className="text-sm text-muted-foreground">{j.body}</div>
                    </div>
                    <ArrowUpRight className="ml-auto h-4 w-4 self-center text-muted-foreground opacity-0 transition-all group-hover:opacity-100" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Skills ---------------- */

function Skills() {
  const groups = [
    {
      icon: Code2,
      title: "Frontend",
      items: ["React.js", "Next.js", "Angular", "Redux", "RxJS", "Tailwind", "SCSS"],
    },
    {
      icon: Server,
      title: "Backend",
      items: ["Node.js", "NestJS", "Express", "REST APIs", "Microservices", "WebSockets"],
    },
    {
      icon: Smartphone,
      title: "Mobile & Desktop",
      items: ["Ionic", "Electron.js", "Cordova", "Android SDK 30-35", "Offline-first"],
    },
    {
      icon: Database,
      title: "Data & Storage",
      items: ["MySQL", "SQLite", "IndexedDB", "AES (Crypto.js)", "Bi-directional sync"],
    },
    {
      icon: Layers,
      title: "Practices",
      items: ["Agile/Scrum", "RBAC", "Component-driven", "Code reviews", "Perf optimisation"],
    },
    {
      icon: Bot,
      title: "AI Tooling",
      items: ["GitHub Copilot", "Claude.ai", "Windsurf", "Gemini", "Figma", "Postman"],
    },
  ];
  return (
    <section className="relative bg-card/40 py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel id="skills" eyebrow="Skill set" title="A modern, full-stack toolbox." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-border bg-background p-6 transition-colors hover:border-primary/40"
              >
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:rotate-6">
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
                <Sparkles className="absolute -bottom-4 -right-4 h-24 w-24 text-primary/5 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */

const projects = [
  {
    client: "Lenovo",
    title: "T3 — Platform & Event Manager",
    impact: "Real-time event & quiz platform for 2,000+ active users.",
    body: "Built scalable WebSocket architecture, dynamic leaderboards based on accuracy & response time, QR-based attendance, and high-concurrency analytics.",
    stack: ["Next.js", "Node.js", "MySQL", "Socket.IO"],
    metrics: [
      { k: "+50%", v: "engagement" },
      { k: "2k+", v: "live users" },
    ],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    accent: "from-orange-200/60 to-rose-200/40",
  },
  {
    client: "Lenovo",
    title: "Evolve App",
    impact: "Onboarding success rate up ~45% after replacing a broken auto-verification flow.",
    body: "Led solo Android SDK migration from API 30 → 35, resolved WebView regressions across 10+ screens, and built the competitor data-capture module for 100+ sales partners.",
    stack: ["Ionic", "Angular", "SQLite", "Android SDK"],
    metrics: [
      { k: "+45%", v: "onboarding" },
      { k: "10+", v: "screens migrated" },
    ],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    accent: "from-amber-200/60 to-orange-200/40",
  },
  {
    client: "Samsung",
    title: "LLS — Language Localization Solution",
    impact: "Offline-first Electron app for localizing 20+ languages in restricted networks.",
    body: "SQLite-backed persistent storage with zero sync errors, Excel bulk import/export with drag-and-drop restructuring, AES-encrypted at rest for enterprise compliance.",
    stack: ["Electron", "React", "SQLite", "i18next", "Crypto.js"],
    metrics: [
      { k: "-40%", v: "manual entry" },
      { k: "20+", v: "languages" },
    ],
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=1200&q=80",
    accent: "from-sky-200/60 to-indigo-200/40",
  },
  {
    client: "Samsung",
    title: "Indonesia Preorder Portal",
    impact: "Mobile-optimised portal handling launch-day traffic across a fragmented Android ecosystem.",
    body: "Dynamic conditional promo flows across multiple SKUs and promotion types, reducing promoter input errors at launch.",
    stack: ["React.js", "Node.js", "TypeScript"],
    metrics: [
      { k: "↓", v: "input errors" },
      { k: "↑", v: "cross-device" },
    ],
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
    accent: "from-emerald-200/60 to-teal-200/40",
  },
  {
    client: "Agency",
    title: "ATD — Agency Trade Desk",
    impact: "Media Library cutting duplicate uploads by ~60% across Meta, DV360 & YouTube.",
    body: "Modular, reusable React components reduced campaign-creation time by ~2 hours per setup for media teams.",
    stack: ["React", "Redux", "Node.js", "TypeScript"],
    metrics: [
      { k: "-60%", v: "duplicates" },
      { k: "-2h", v: "per setup" },
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    accent: "from-fuchsia-200/60 to-pink-200/40",
  },
  {
    client: "Adani",
    title: "Field Service App (TSE / Darpan / AKC)",
    impact: "Eliminated ~100% of connectivity-related data loss for field teams in low-signal zones.",
    body: "Two-way SQLite ↔ server sync handling 1M+ records for 2,000+ field engineers; resolved 12+ critical bugs and streamlined workflows.",
    stack: ["Ionic", "SQLite", "TypeScript", "Cordova"],
    metrics: [
      { k: "1M+", v: "records" },
      { k: "-25%", v: "escalations" },
    ],
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    accent: "from-lime-200/60 to-emerald-200/40",
  },
];

function Projects() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          id="projects"
          eyebrow="Selected work"
          title={"Things I've shipped\nthat moved the needle."}
        />

        <div className="space-y-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.04}>
              <motion.article
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition-colors hover:border-primary/40 md:p-10"
              >
                <div className="flex flex-col gap-8 md:flex-row md:items-stretch">
                  <div className="md:w-1/2">
                    <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br ${p.accent} border border-border`}>
                      <img
                        src={p.image}
                        alt={`${p.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    </div>
                  </div>
                  <div className="flex flex-col md:w-1/2">
                    <div className="mb-2 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
                      <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">
                        {p.client}
                      </span>
                      <span>0{i + 1}</span>
                    </div>
                    <h3 className="font-display text-3xl md:text-4xl">{p.title}</h3>
                    <p className="mt-3 text-lg text-foreground/90">{p.impact}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{p.body}</p>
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
                          className="rounded-2xl border border-border bg-background p-4 transition-colors group-hover:border-primary/30"
                        >
                          <div className="font-display text-3xl text-primary">{m.k}</div>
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

/* ---------------- Reviews ---------------- */

const reviews = [
  {
    quote:
      "Omkar's offline-first architecture eliminated nearly every connectivity issue our field teams reported. Quietly excellent engineer.",
    name: "Engineering Lead",
    role: "Adani Field Ops",
  },
  {
    quote:
      "Led the SDK 35 migration solo and shipped before Google's deadline. Pragmatic, thorough, low-drama.",
    name: "Project Manager",
    role: "Lenovo Evolve",
  },
  {
    quote:
      "The localization tool replaced a fragile workflow with something our team actually enjoys using. Zero sync errors after launch.",
    name: "Localization PM",
    role: "Samsung",
  },
  {
    quote:
      "Reusable component system cut our campaign setup time in half. Strong design sense in addition to clean code.",
    name: "Tech Lead",
    role: "ATD / Agency",
  },
];

function Reviews() {
  return (
    <section className="relative bg-card/40 py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel id="reviews" eyebrow="Reviews" title="What teammates say." />
        <div className="grid gap-5 md:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.05}>
              <motion.figure
                whileHover={{ y: -3 }}
                className="relative h-full rounded-3xl border border-border bg-background p-8"
              >
                <Quote className="h-6 w-6 text-primary" />
                <blockquote className="mt-4 font-display text-2xl leading-snug">
                  "{r.quote}"
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between">
                  <div>
                    <div className="font-medium">{r.name}</div>
                    <div className="text-sm text-muted-foreground">{r.role}</div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="h-3.5 w-3.5 fill-primary text-primary" />
                    ))}
                  </div>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */

function Contact() {
  return (
    <section id="contact" className="relative py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-primary/10 via-card to-accent/30 p-8 md:p-16 grain">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl blob"
          />
          <div className="relative grid gap-12 md:grid-cols-2">
            <div>
              <Reveal>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Contact
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display text-5xl leading-[1.05] md:text-6xl">
                  Let's build <span className="italic text-primary">something</span> good.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-md text-muted-foreground">
                  Have a project in mind, a role to fill, or just want to nerd out about
                  offline-first sync? My inbox is open.
                </p>
              </Reveal>

              <div className="mt-8 space-y-3">
                {[
                  {
                    icon: Mail,
                    label: "omkargorivale27@gmail.com",
                    href: "mailto:omkargorivale27@gmail.com",
                  },
                  { icon: Phone, label: "+91 90294 20705", href: "tel:+919029420705" },
                  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/" },
                  { icon: Github, label: "GitHub", href: "https://github.com/" },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="group flex items-center gap-3 rounded-2xl border border-border bg-card/60 px-4 py-3 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/40"
                  >
                    <c.icon className="h-4 w-4 text-primary" />
                    <span className="text-sm">{c.label}</span>
                    <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-hover:rotate-45 group-hover:text-primary" />
                  </a>
                ))}
              </div>
            </div>

            <Reveal delay={0.2}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const name = (form.elements.namedItem("name") as HTMLInputElement).value;
                  const email = (form.elements.namedItem("email") as HTMLInputElement).value;
                  const msg = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
                  window.location.href = `mailto:omkargorivale27@gmail.com?subject=Portfolio enquiry from ${encodeURIComponent(
                    name
                  )}&body=${encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")")}`;
                }}
                className="rounded-3xl border border-border bg-background/80 p-6 backdrop-blur"
              >
                <div className="space-y-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-muted-foreground">
                      Name
                    </label>
                    <input
                      name="name"
                      required
                      placeholder="Jane Cooper"
                      className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-muted-foreground">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="jane@company.com"
                      className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell me about the project…"
                      className="mt-2 w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Send message
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                    <CheckCircle2 className="h-3 w-3 text-primary" />
                    Typical reply within 24 hours
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
        <div>© {new Date().getFullYear()} Omkar Gorivale. Crafted with care.</div>
        <div className="flex items-center gap-4">
          <a href="#top" className="link-underline">Back to top</a>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span>Navi Mumbai · India</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Exports ---------------- */

export {
  Hero,
  TechMarquee,
  About,
  Skills,
  Projects,
  Reviews,
  Contact,
  Footer,
};
