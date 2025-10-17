import { Header } from "@/components/header";
import { ContentTypeNav } from "@/components/content-type-nav";

interface BlogPost {
  title: string;
  date: string;
  readTime: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    title: "Building Accessible Web Applications",
    date: "Apr 28",
    readTime: "8min",
    slug: "accessible-web-apps",
  },
  {
    title: "The Art of Minimalist Design",
    date: "Apr 15",
    readTime: "6min",
    slug: "minimalist-design",
  },
  {
    title: "Modern CSS Techniques for 2024",
    date: "Apr 8",
    readTime: "10min",
    slug: "modern-css-2024",
  },
  {
    title: "TypeScript Best Practices",
    date: "Mar 22",
    readTime: "12min",
    slug: "typescript-best-practices",
  },
  {
    title: "Component Architecture Patterns",
    date: "Mar 10",
    readTime: "15min",
    slug: "component-patterns",
  },
  {
    title: "Performance Optimization Tips",
    date: "Feb 28",
    readTime: "9min",
    slug: "performance-tips",
  },
];

export default function BlogPage() {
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
          </section>

          {/* Blog Posts List */}
          <section className="space-y-8">
            <div className="text-6xl font-bold text-muted-foreground/10">
              2024
            </div>
            <ul className="space-y-6">
              {blogPosts.map((post) => (
                <li key={post.slug}>
                  <a
                    href={`/blog/${post.slug}`}
                    className="group flex items-baseline gap-4 transition-colors hover:text-foreground"
                  >
                    <span className="text-base font-medium group-hover:underline">
                      {post.title}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {post.date}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {post.readTime}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
