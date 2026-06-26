import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { Reveal } from "./Reveal";
import { contactLinks, CONTACT_EMAIL } from "./data/contact";

export function Contact() {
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
                {contactLinks.map((c) => (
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
                  window.location.href = `mailto:${CONTACT_EMAIL}?subject=Portfolio enquiry from ${encodeURIComponent(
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
