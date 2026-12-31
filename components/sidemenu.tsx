"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Projector, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const items = [
  { href: "/dashboard", name: "Dashboard", Icon: LayoutDashboard },
  { href: "/projects", name: "Projects", Icon: Projector },
  { href: "/settings", name: "Settings", Icon: Settings },
] as const

export default function Sidemenu() {
  const pathname = usePathname()

  return (
    <nav className="flex gap-1 overflow-x-auto p-2 md:flex-col md:py-4">
      {items.map(({ href, name, Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          className={cn(
            "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium md:gap-3",
            pathname === href
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted hover:text-foreground"
          )}
          prefetch={false}
        >
          <Icon className="h-5 w-5" />
          {name}
        </Link>
      ))}
    </nav>
  )
}
