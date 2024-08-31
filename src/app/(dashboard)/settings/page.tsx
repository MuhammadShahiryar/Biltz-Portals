import { invoke } from "@/src/app/blitz-server"
import { redirect } from "next/navigation"
import getCurrentUser from "@/src/app/users/queries/getCurrentUser"
export default async function Settings() {
  const currentUser = await invoke(getCurrentUser, null)
  if (!currentUser) {
    redirect("/login")
  }
  return currentUser ? (
    <main className="flex-1 px-4 py-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">Generative Labs Settings</h1>
      </div>
    </main>
  ) : (
    <></>
  )
}
