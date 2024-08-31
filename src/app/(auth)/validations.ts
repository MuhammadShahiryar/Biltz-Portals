import { z } from "zod"

export const email = z
  .string()
  .email()
  .transform((str) => str.toLowerCase().trim())
export const name = z
  .string()
  .min(2)
  .max(24)
  .transform((str) => str.toLowerCase().trim())

export const password = z
  .string()
  .min(10)
  .max(100)
  .transform((str) => str.trim())

export const Signup = z.object({
  name,
  email,
  password,
})

export const Login = z.object({
  email,
  password: z.string(),
})
