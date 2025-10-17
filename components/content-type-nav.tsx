"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const contentTypes = [
  { name: "Blog", href: "/blog" },
  { name: "Talks", href: "/talks" },
  { name: "Podcasts", href: "/podcasts" },
  { name: "Streams", href: "/streams" },
  { name: "Notes", href: "/notes" },
]

export function ContentTypeNav() {
  const pathname = usePathname()

  return (
    <h1 className="text-4xl font-bold tracking-tight">
      {contentTypes.map((type, index) => {
        const isActive = pathname === type.href
        return (
          <span key={type.name}>
            {index > 0 && " "}
            <Link
              href={type.href}
              className={
                isActive
                  ? "text-foreground transition-colors hover:text-foreground/80"
                  : "text-muted-foreground/40 transition-colors hover:text-muted-foreground/60"
              }
            >
              {type.name}
            </Link>
            {index < contentTypes.length - 1 && " "}
          </span>
        )
      })}
    </h1>
  )
}
