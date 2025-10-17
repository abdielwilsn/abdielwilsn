import { Header } from "@/components/header";
import { ContentTypeNav } from "@/components/content-type-nav";

interface Podcast {
  title: string;
  show: string;
  date: string;
  duration: string;
  description: string;
  link?: string;
}

const podcasts: Podcast[] = [
  {
    title: "The Future of Web Development",
    show: "Developer Tea",
    date: "Apr 15, 2024",
    duration: "45min",
    description:
      "Discussing emerging trends in web development, including server components, edge computing, and the evolution of JavaScript frameworks.",
    link: "#",
  },
  {
    title: "Building Design Systems at Scale",
    show: "Design Details",
    date: "Mar 8, 2024",
    duration: "52min",
    description:
      "How to create and maintain design systems that work across multiple teams and products, with a focus on component architecture and documentation.",
    link: "#",
  },
  {
    title: "Accessibility in Modern Web Apps",
    show: "The Changelog",
    date: "Feb 20, 2024",
    duration: "38min",
    description:
      "A conversation about making web applications accessible to everyone, covering WCAG guidelines, testing strategies, and common pitfalls.",
    link: "#",
  },
];

export default function PodcastsPage() {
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
              Podcast episodes where I discuss web development, design, and
              technology.
            </p>
          </section>

          {/* Podcasts List */}
          <section className="space-y-8">
            <div className="text-6xl font-bold text-muted-foreground/10">
              2024
            </div>
            <ul className="space-y-6">
              {podcasts.map((podcast) => (
                <li key={podcast.title} className="space-y-2">
                  <div className="group">
                    {podcast.link ? (
                      <a
                        href={podcast.link}
                        className="text-base font-medium transition-colors hover:text-foreground hover:underline"
                      >
                        {podcast.title}
                      </a>
                    ) : (
                      <h3 className="text-base font-medium">{podcast.title}</h3>
                    )}
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <span className="font-medium">{podcast.show}</span>
                      <span>•</span>
                      <span>{podcast.date}</span>
                      <span>•</span>
                      <span>{podcast.duration}</span>
                    </div>
                  </div>
                  <p className="leading-relaxed text-muted-foreground">
                    {podcast.description}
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
