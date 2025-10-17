import { Header } from "@/components/header";
import { ContentTypeNav } from "@/components/content-type-nav";

interface Talk {
  title: string;
  event: string;
  date: string;
  location: string;
  description: string;
  slides?: string;
  video?: string;
}

const talks: Talk[] = [
  {
    title: "Building Accessible Components",
    event: "React Conference 2024",
    date: "May 15, 2024",
    location: "San Francisco, CA",
    description:
      "A deep dive into creating accessible React components that work for everyone, covering ARIA patterns, keyboard navigation, and screen reader support.",
    slides: "#",
    video: "#",
  },
  {
    title: "Modern CSS Architecture",
    event: "CSS Day",
    date: "March 22, 2024",
    location: "Amsterdam, Netherlands",
    description:
      "Exploring modern CSS techniques including container queries, cascade layers, and CSS custom properties for scalable design systems.",
    slides: "#",
  },
  {
    title: "TypeScript for Design Systems",
    event: "Design Systems Meetup",
    date: "January 10, 2024",
    location: "Virtual",
    description:
      "How to leverage TypeScript to build type-safe, self-documenting component libraries that scale across large teams.",
    slides: "#",
    video: "#",
  },
];

export default function TalksPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container max-w-screen-xl py-16">
        <div className="mx-auto max-w-3xl space-y-12">
          {/* Header */}
          <section className="space-y-4">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>English Only</span>
              </label>
            </div>
            <ContentTypeNav />
            <h1 className="text-4xl font-bold tracking-tight">Talks</h1>
            <p className="text-base text-muted-foreground">
              I occasionally speak at conferences and meetups about web
              development, accessibility, and design systems.
            </p>
          </section>

          {/* Talks List */}
          <section className="space-y-8">
            {talks.map((talk) => (
              <article
                key={talk.title}
                className="space-y-4 border-b pb-8 last:border-0"
              >
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold">{talk.title}</h2>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium">{talk.event}</span>
                    <span>•</span>
                    <span>{talk.date}</span>
                    <span>•</span>
                    <span>{talk.location}</span>
                  </div>
                </div>
                <p className="leading-relaxed text-muted-foreground">
                  {talk.description}
                </p>
                <div className="flex gap-4">
                  {talk.slides && (
                    <a
                      href={talk.slides}
                      className="text-sm font-medium underline decoration-muted-foreground underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      View Slides
                    </a>
                  )}
                  {talk.video && (
                    <a
                      href={talk.video}
                      className="text-sm font-medium underline decoration-muted-foreground underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      Watch Video
                    </a>
                  )}
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
