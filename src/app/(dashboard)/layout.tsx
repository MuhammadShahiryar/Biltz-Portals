import Link from "next/link"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { LogoutButton } from "@/src/app/(auth)/components/LogoutButton"
import { invoke } from "@/src/app/blitz-server"
import { redirect } from "next/navigation"
import getCurrentUser from "@/src/app/users/queries/getCurrentUser"
import Sidemenu from "@/components/sidemenu"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await invoke(getCurrentUser, null)
  if (!currentUser) {
    redirect("/login")
  }

  return (
    <>
      <div className="flex min-h-screen">
        <aside className="fixed inset-y-0 left-0 z-10 flex w-64 flex-col border-r bg-background">
          <div className="flex h-16 shrink-0 items-center px-4">
            <Link href="/dashboard" className="flex items-center gap-2 font-bold" prefetch={false}>
              <MountainIcon className="h-6 w-6" />
              <span>GL</span>
            </Link>
          </div>
          <Sidemenu />
        </aside>
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center border-b bg-background px-4">
            <div className="flex flex-1 items-center gap-4">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 font-bold"
                prefetch={false}
              >
                <MountainIcon className="h-6 w-6" />
                <span>Biltz Dashboard</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Image
                      src="/profile.jpg"
                      width={100}
                      height={100}
                      alt="user image"
                      style={{ aspectRatio: "32/32", objectFit: "cover" }}
                      className="rounded-full"
                    />
                    <span className="sr-only">Toggle user menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />{" "}
                  <DropdownMenuItem>
                    <LogoutButton />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          {children}
        </div>
      </div>
    </>
  )
}

function MountainIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  )
}
