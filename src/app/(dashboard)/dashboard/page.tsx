import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { invoke } from "@/src/app/blitz-server"
import { requireCurrentUser } from "@/src/app/users/requireCurrentUser"
import getProjects from "../projects/queries/getProjects"
import { PROJECT_STATUSES, STATUS_LABELS } from "../projects/validations"

export const metadata: Metadata = { title: "Dashboard" }

export default async function DashboardPage() {
  const user = await requireCurrentUser()
  const projects = await invoke(getProjects, null)

  return (
    <>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-2 text-muted-foreground">Welcome back, {user.name ?? user.email}.</p>
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        {PROJECT_STATUSES.map((status) => (
          <div key={status} className="rounded-lg border p-4">
            <dt className="text-sm text-muted-foreground">{STATUS_LABELS[status]} projects</dt>
            <dd className="mt-1 text-3xl font-semibold">
              {projects.filter((project) => project.status === status).length}
            </dd>
          </div>
        ))}
      </dl>
      <Button asChild className="mt-6">
        <Link href="/projects">Manage projects</Link>
      </Button>
    </>
  )
}
