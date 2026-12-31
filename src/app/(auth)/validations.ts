import { z } from "zod"

export const email = z.string().trim().toLowerCase().pipe(z.email())
export const name = z.string().trim().min(2).max(24)

// Passwords are kept exactly as typed: changing them here would make login fail later
export const password = z.string().min(10).max(100)

export const Signup = z.object({
  name,
  email,
  password,
})

export const Login = z.object({
  email,
  password: z.string().min(1).max(100),
})
