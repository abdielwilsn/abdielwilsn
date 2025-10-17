import { Header } from "@/components/header";
import { ContentTypeNav } from "@/components/content-type-nav";

interface Stream {
  title: string;
  date: string;
  duration: string;
  platform: string;
  description: string;
  link?: string;
}

const streams: Stream[] = [
  {
    title: "Building a Design System from Scratch",
    date: "Apr 22, 2024",
    duration: "2h 15min",
    platform: "Twitch",
    description:
      "Live coding session where we build a complete design system with React, TypeScript, and Tailwind CSS, including component documentation.",
    link: "#",
  },
  {
    title: "Code Review: Open Source Contributions",
    date: "Apr 5, 2024",
    duration: "1h 45min",
    platform: "YouTube",
    description:
      "Reviewing and discussing open source pull requests, covering best practices for code quality, testing, and documentation.",
    link: "#",
  },
  {
    title: "Debugging Complex React Applications",
    date: "Mar 18, 2024",
    duration: "2h 30min",
    platform: "Twitch",
    description:
      "Deep dive into debugging techniques for React applications, including performance profiling, state management issues, and memory leaks.",
    link: "#",
  },
];

export default function StreamsPage() {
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
            <p className="text-base text-muted-foreground">
              Live coding streams and technical discussions about web
              development.
            </p>
          </section>

          {/* Streams List */}
          <section className="space-y-8">
            <div className="text-6xl font-bold text-muted-foreground/10">
              2024
            </div>
            <ul className="space-y-6">
              {streams.map((stream) => (
                <li key={stream.title} className="space-y-2">
                  <div className="group">
                    {stream.link ? (
                      <a
                        href={stream.link}
                        className="text-base font-medium transition-colors hover:text-foreground hover:underline"
                      >
                        {stream.title}
                      </a>
                    ) : (
                      <h3 className="text-base font-medium">{stream.title}</h3>
                    )}
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <span className="font-medium">{stream.platform}</span>
                      <span>•</span>
                      <span>{stream.date}</span>
                      <span>•</span>
                      <span>{stream.duration}</span>
                    </div>
                  </div>
                  <p className="leading-relaxed text-muted-foreground">
                    {stream.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
