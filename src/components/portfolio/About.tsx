import { ArrowUpRight, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { journey } from "./data/journey";

export function About() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* <SectionLabel
        
          eyebrow="About"
          title={"Code is craft.\nI sweat the details."}
        /> */}
        <SectionLabel
          id="about"
          eyebrow="01 — About"
          title="Engineer with a designer's eye."
        />
        <div className="grid gap-16 md:grid-cols-5">
          <Reveal className="md:col-span-2">
            <div className="sticky top-28">
              <div className="relative h-72 w-full overflow-hidden from-accent via-card to-secondary grain">
                <p className="text-xl leading-relaxed text-foreground/90">
                  <span className="text-accent">I'm</span> a results-driven
                  full-stack developer who enjoys turning gnarly enterprise
                  problems into clean, performant products. From{" "}
                  <span className="text-accent">offline-first mobile apps</span>{" "}
                  for field engineers to{" "}
                  <span className="text-accent">real-time event platforms</span>{" "}
                  handling 2,000+ concurrent users — I love the messy middle
                  where design, performance, and reliability meet.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-3">
            {/* <Reveal>
             
            </Reveal> */}

            <div className=" space-y-6">
              {journey.map((j, i) => (
                <Reveal key={j.year} delay={i * 0.05}>
                  <div
                    className={`group flex w-full ${i % 2 === 0 ? "justify-start" : "justify-end"} gap-6 rounded-2xl border border-transparent p-4 transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-card`}
                  >
                    <div className="font-display text-2xl text-foreground/40 group-hover:text-foreground/80">
                      {j.year}
                    </div>
                    <div>
                      <div className="font-medium">{j.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {j.body}
                      </div>
                    </div>
                    {/* <ArrowUpRight className="ml-auto h-4 w-4 self-center text-muted-foreground opacity-0 transition-all group-hover:opacity-100" /> */}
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
