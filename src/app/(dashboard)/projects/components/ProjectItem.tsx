"use client"
import { useState, useTransition } from "react"
import { useMutation } from "@blitzjs/rpc"
import { Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import type { Project } from "@/db"
import deleteProject from "../mutations/deleteProject"
import updateProjectStatus from "../mutations/updateProjectStatus"
import { PROJECT_STATUSES, STATUS_LABELS } from "../validations"

interface ProjectItemProps {
  project: Pick<Project, "id" | "name" | "description" | "status">
}

export function ProjectItem({ project }: ProjectItemProps) {
  const [updateStatusMutation] = useMutation(updateProjectStatus, { throwOnError: false })
  const [deleteMutation] = useMutation(deleteProject, { throwOnError: false })
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string>()
  const router = useRouter()

  const run = (action: () => Promise<unknown>) =>
    startTransition(async () => {
      setError(undefined)
      try {
        await action()
        router.refresh()
      } catch {
        setError("That change couldn't be saved. Please try again.")
      }
    })

  return (
    <li className="rounded-lg border p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="break-words font-medium">{project.name}</h2>
          {project.description && (
            <p className="mt-1 break-words text-sm text-muted-foreground">{project.description}</p>
          )}
        </div>
        <div className="flex items-center gap-1">
          <select
            aria-label={`Status of ${project.name}`}
            className="h-9 rounded-md border border-input bg-background px-2 text-sm"
            value={project.status}
            disabled={isPending}
            onChange={(event) => {
              const status = event.target.value as Project["status"]
              run(() => updateStatusMutation({ id: project.id, status }))
            }}
          >
            {PROJECT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </select>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Delete ${project.name}`}
            disabled={isPending}
            onClick={() => {
              if (window.confirm(`Delete "${project.name}"? This can't be undone.`)) {
                run(() => deleteMutation({ id: project.id }))
              }
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </li>
  )
}
