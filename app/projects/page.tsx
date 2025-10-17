import { Header } from "@/components/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Project {
  title: string;
  description: string;
  date: string;
  image: string;
  tags: string[];
  link?: string;
}

const projects: Project[] = [
  {
    title: "Design System",
    description:
      "A comprehensive component library built with React and TypeScript, featuring accessible components and dark mode support.",
    date: "Jun 15, 2024",
    image: "/modern-design-system-interface.png",
    tags: ["React", "TypeScript", "Tailwind CSS", "Storybook"],
    link: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "A minimalist portfolio showcasing projects and writing, built with Next.js and featuring smooth animations.",
    date: "May 8, 2024",
    image: "/minimal-portfolio-website.png",
    tags: ["Next.js", "Framer Motion", "MDX"],
    link: "#",
  },
  {
    title: "E-commerce Platform",
    description:
      "Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
    date: "Apr 20, 2024",
    image: "/ecommerce-dashboard.png",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Prisma"],
    link: "#",
  },
  {
    title: "Task Management App",
    description:
      "Collaborative task management tool with real-time updates, drag-and-drop interface, and team features.",
    date: "Mar 12, 2024",
    image: "/task-management-kanban.png",
    tags: ["React", "Firebase", "DnD Kit"],
    link: "#",
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container max-w-screen-xl py-16">
        <div className="mx-auto max-w-5xl space-y-12">
          {/* Header */}
          <section className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight">Projects</h1>
            <p className="text-base text-muted-foreground">
              A collection of things I've built and experiments I've worked on.
            </p>
          </section>

          {/* Projects Grid */}
          <section className="grid gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <Card
                key={project.title}
                className="overflow-hidden transition-shadow hover:shadow-lg"
              >
                <div className="aspect-video overflow-hidden bg-muted">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    {project.link && (
                      <a
                        href={project.link}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                        aria-label={`View ${project.title}`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" x2="21" y1="14" y2="3" />
                        </svg>
                      </a>
                    )}
                  </div>
                  <CardDescription className="text-sm text-muted-foreground">
                    {project.date}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
