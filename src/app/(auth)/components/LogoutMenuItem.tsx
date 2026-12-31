"use client"
import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import logout from "../mutations/logout"

export function LogoutMenuItem() {
  const router = useRouter()
  const [logoutMutation] = useMutation(logout)

  return (
    <DropdownMenuItem
      onSelect={async () => {
        await logoutMutation()
        router.push("/login")
        router.refresh()
      }}
    >
      Logout
    </DropdownMenuItem>
  )
}
