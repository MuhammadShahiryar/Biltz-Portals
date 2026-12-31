import { z } from "zod"
import { name, password } from "@/src/app/(auth)/validations"

export const UpdateProfile = z.object({ name })

export const ChangePassword = z.object({
  currentPassword: z.string().min(1).max(100),
  newPassword: password,
})
