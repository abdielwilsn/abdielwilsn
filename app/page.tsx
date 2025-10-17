import { Header } from "@/components/header";
import { SocialLinks } from "@/components/social-links";

const Badge = ({ 
  children, 
  icon 
}: { 
  children: React.ReactNode; 
  icon?: React.ReactNode 
}) => (
  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-sm whitespace-nowrap">
    {icon && <span className="w-4 h-4 flex-shrink-0">{icon}</span>}
    {children}
  </span>
);

// Placeholder icon component
const Icon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full opacity-50">
    <rect x="4" y="4" width="16" height="16" rx="3" />
  </svg>
);

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container max-w-screen-xl py-16">
        <div className="mx-auto max-w-3xl space-y-12">
          {/* Hero Section */}
          <section className="space-y-4">
            <h1 className="text-5xl font-bold tracking-tight text-balance">
              Abdiel Wilson
            </h1>
            <p className="text-xl text-muted-foreground">
              Backend Developer · System Builder · Problem Solver
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              I turn ideas into reliable systems — clean APIs, rock-solid logic,
              and smooth performance under the hood.
            </p>
          </section>

          {/* Work & Projects Overview */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm">Working at</span>
              <Badge icon={<Icon />}>Freelance / Independent</Badge>
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm">Creator of</span>
              <Badge icon={<Icon />}>Stubber CLI</Badge>
              <Badge icon={<Icon />}>MailForge</Badge>
              <Badge icon={<Icon />}>FinLegal AI</Badge>
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm">Core team of</span>
              <Badge icon={<Icon />}>Open Source Devs NG</Badge>
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm">Maintaining</span>
              <Badge icon={<Icon />}>Laravel + Vue starter kits</Badge>
              <Badge icon={<Icon />}>AI utility stubs</Badge>
              <Badge icon={<Icon />}>Dockerized dev setups</Badge>
            </div>
          </section>

          {/* About Section */}
          <section className="space-y-6">
            <p className="text-lg leading-relaxed">
              Hey there 👋 — I'm Abdiel, a backend-first developer who loves building
              systems that actually work. I care about business logic, not just code —
              the kind that makes products tick, scales with users, and keeps things fast
              and predictable.
            </p>
            <p className="text-lg leading-relaxed">
              I spend most of my time working with{" "}
              <span className="font-medium text-foreground">Laravel (PHP)</span> and{" "}
              <span className="font-medium text-foreground">Vue.js</span>, crafting
              full-stack apps that bridge great design with solid engineering. Whether
              it's an authentication system, a payment gateway, or an AI-powered
              dashboard — I like being the person who wires it all up neatly behind
              the scenes.
            </p>
            <p className="text-lg leading-relaxed">
              I've worked on projects in{" "}
              <span className="font-medium text-foreground">finance</span>,{" "}
              <span className="font-medium text-foreground">e-commerce</span>, and{" "}
              <span className="font-medium text-foreground">developer tools</span>.
              These days, I'm experimenting with building my own open-source packages
              and backend utilities — the kind of tools I wish existed when I started coding.
            </p>
          </section>

          {/* Current Work */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">What I'm up to lately</h2>
            <div className="space-y-4">
              <p className="text-lg leading-relaxed">
                Lately, I've been deep-diving into Docker, Laravel internals, and exploring
                how AI fits into backend workflows. I'm also working on a few fun
                side-projects — some open source, some secret (for now 👀).
              </p>
              <p className="text-lg leading-relaxed">
                When I'm not coding, you'll probably find me playing{" "}
                <span className="font-medium text-foreground">chess</span> ♟️,
                catching up on some{" "}
                <span className="font-medium text-foreground">anime</span> (huge fan of{" "}
                <span className="italic">Attack on Titan</span> — easily my all-time favorite),
                or refining some half-finished side project that got *too* interesting at 2 AM.
              </p>
            </div>
          </section>

          {/* Social Links */}
          <section className="space-y-4 border-t pt-8">
            <h2 className="text-lg font-medium">Find me on</h2>
            <SocialLinks />
            <p className="text-sm text-muted-foreground">
              Or just say hi — I'm always down to chat tech, systems, anime theories,
              or chess openings ☕
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}