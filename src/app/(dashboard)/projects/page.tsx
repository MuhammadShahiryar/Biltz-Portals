import type { Metadata } from "next"
import { invoke } from "@/src/app/blitz-server"
import { requireCurrentUser } from "@/src/app/users/requireCurrentUser"
import { CreateProjectForm } from "./components/CreateProjectForm"
import { ProjectItem } from "./components/ProjectItem"
import getProjects from "./queries/getProjects"

export const metadata: Metadata = { title: "Projects" }

export default async function ProjectsPage() {
  await requireCurrentUser()
  const projects = await invoke(getProjects, null)

  return (
    <>
      <h1 className="text-3xl font-bold">Projects</h1>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1fr_20rem]">
        {projects.length > 0 ? (
          <ul className="space-y-3">
            {projects.map((project) => (
              <ProjectItem key={project.id} project={project} />
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">No projects yet. Add your first one.</p>
        )}
        <section aria-label="Add a project" className="rounded-lg border p-4">
          <CreateProjectForm />
        </section>
      </div>
    </>
  )
}
