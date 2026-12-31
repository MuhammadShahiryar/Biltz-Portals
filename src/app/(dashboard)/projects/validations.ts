import { z } from "zod"

export const PROJECT_STATUSES = ["PLANNED", "ACTIVE", "COMPLETED"] as const

export const STATUS_LABELS: Record<(typeof PROJECT_STATUSES)[number], string> = {
  PLANNED: "Planned",
  ACTIVE: "Active",
  COMPLETED: "Completed",
}

const id = z.string().regex(/^[0-9a-f]{24}$/i, "Invalid project id")

export const CreateProject = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(500),
})

export const UpdateProjectStatus = z.object({ id, status: z.enum(PROJECT_STATUSES) })

export const DeleteProject = z.object({ id })
