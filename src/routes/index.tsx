import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/nav";
import {
  Hero,
  TechMarquee,
  About,
  Skills,
  Projects,
  Reviews,
  Contact,
  Footer,
} from "@/components/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Omkar Gorivale — Full-Stack Developer Portfolio" },
      {
        name: "description",
        content:
          "Full-Stack Developer with 3.5+ years building scalable web, mobile, and desktop apps for Samsung and Lenovo using React, Next.js, Angular, Ionic, Node.js and TypeScript.",
      },
      { property: "og:title", content: "Omkar Gorivale — Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "Scalable web, mobile, and desktop apps for enterprise clients — React, Next.js, Node.js, Ionic, TypeScript.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
