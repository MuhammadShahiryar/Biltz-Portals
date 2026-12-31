import Image from "next/image"
import Link from "next/link"
import { Mountain } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import Sidemenu from "@/components/sidemenu"
import { LogoutMenuItem } from "@/src/app/(auth)/components/LogoutMenuItem"
import { requireCurrentUser } from "@/src/app/users/requireCurrentUser"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireCurrentUser()

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b bg-background px-4">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold" prefetch={false}>
          <Mountain className="h-6 w-6" />
          <span>Biltz Portal</span>
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Image
                src="/profile.jpg"
                width={40}
                height={40}
                alt=""
                className="aspect-square rounded-full object-cover"
              />
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <LogoutMenuItem />
          </DropdownMenuContent>
        </DropdownMenu>
      </header>
      <div className="flex flex-1 flex-col md:flex-row">
        <aside className="border-b md:w-64 md:shrink-0 md:border-b-0 md:border-r">
          <Sidemenu />
        </aside>
        <main className="min-w-0 flex-1 px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  )
}
