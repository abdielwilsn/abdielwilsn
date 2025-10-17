import { Header } from "@/components/header";
import { ContentTypeNav } from "@/components/content-type-nav";

interface Note {
  title: string;
  date: string;
  content: string;
}

const notes: Note[] = [
  {
    title: "Quick thoughts on CSS Container Queries",
    date: "Apr 25, 2024",
    content:
      "Container queries are finally here and they're changing how we think about responsive design. Instead of viewport-based breakpoints, we can now style components based on their container size. This is huge for component libraries.",
  },
  {
    title: "TypeScript 5.4 features I'm excited about",
    date: "Apr 12, 2024",
    content:
      "The new NoInfer utility type is going to save so much time. Also loving the improved type narrowing for closures. Small changes that make a big difference in daily development.",
  },
  {
    title: "Lessons from building in public",
    date: "Mar 28, 2024",
    content:
      "Been sharing my work more openly lately. It's uncomfortable but valuable. The feedback loop is faster, and the accountability keeps me shipping. Plus, helping others learn along the way feels good.",
  },
  {
    title: "Why I switched to Bun for local development",
    date: "Mar 15, 2024",
    content:
      "The speed difference is noticeable. Package installs are instant, and the built-in test runner is surprisingly good. Still using Node in production, but Bun has become my go-to for local dev.",
  },
  {
    title: "Rethinking component composition",
    date: "Feb 29, 2024",
    content:
      "Moving away from deeply nested component trees. Flatter structures with better prop drilling or context. It's more explicit and easier to debug. Sometimes the simple solution is the right one.",
  },
];

export default function NotesPage() {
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
              Short thoughts and quick notes about development, design, and
              technology.
            </p>
          </section>

          {/* Notes List */}
          <section className="space-y-8">
            <div className="text-6xl font-bold text-muted-foreground/10">
              2024
            </div>
            <ul className="space-y-6">
              {notes.map((note) => (
                <li key={note.title} className="space-y-2">
                  <div className="flex items-baseline gap-4">
                    <h3 className="text-base font-medium">{note.title}</h3>
                    <span className="text-sm text-muted-foreground">
                      {note.date}
                    </span>
                  </div>
                  <p className="leading-relaxed text-muted-foreground">
                    {note.content}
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
