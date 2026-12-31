import { redirect } from "next/navigation"
import { invoke } from "@/src/app/blitz-server"
import getCurrentUser from "./queries/getCurrentUser"

/** For server components: returns the signed-in user, or sends the visitor to the login page. */
export async function requireCurrentUser() {
  const user = await invoke(getCurrentUser, null)
  if (!user) redirect("/login")
  return user
}
