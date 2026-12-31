import type { Metadata } from "next"
import { requireCurrentUser } from "@/src/app/users/requireCurrentUser"
import { ChangePasswordForm } from "./components/ChangePasswordForm"
import { ProfileForm } from "./components/ProfileForm"

export const metadata: Metadata = { title: "Settings" }

export default async function SettingsPage() {
  const user = await requireCurrentUser()

  return (
    <>
      <h1 className="text-3xl font-bold">Settings</h1>
      <p className="mt-2 text-muted-foreground">Signed in as {user.email}</p>
      <div className="mt-6 grid max-w-3xl items-start gap-6 md:grid-cols-2">
        <section className="rounded-lg border p-4">
          <h2 className="mb-4 font-semibold">Profile</h2>
          <ProfileForm name={user.name ?? ""} />
        </section>
        <section className="rounded-lg border p-4">
          <h2 className="mb-4 font-semibold">Password</h2>
          <ChangePasswordForm />
        </section>
      </div>
    </>
  )
}
