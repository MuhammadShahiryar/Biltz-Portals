import { redirect } from "next/navigation"
import getCurrentUser from "@/src/app/users/queries/getCurrentUser"
import { invoke } from "@/src/app/blitz-server"

export default async function Home() {
  const currentUser = await invoke(getCurrentUser, null)
  redirect(currentUser ? "/dashboard" : "/login")
}
