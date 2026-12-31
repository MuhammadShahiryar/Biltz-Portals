import { SecurePassword } from "@blitzjs/auth/secure-password"
import { resolver } from "@blitzjs/rpc"
import { AuthenticationError } from "blitz"
import db from "@/db"
import { Role } from "@/types"
import { clearLoginAttempts, registerLoginAttempt } from "../loginThrottle"
import { Login } from "../validations"

async function authenticateUser(email: string, password: string) {
  const user = await db.user.findUnique({ where: { email } })
  if (!user) {
    // Take as long as a real check, so timing doesn't reveal which emails have accounts
    await SecurePassword.hash(password)
    throw new AuthenticationError()
  }

  const result = await SecurePassword.verify(user.hashedPassword, password)
  if (result === SecurePassword.VALID_NEEDS_REHASH) {
    const hashedPassword = await SecurePassword.hash(password)
    await db.user.update({ where: { id: user.id }, data: { hashedPassword } })
  }

  return user
}

export default resolver.pipe(resolver.zod(Login), async ({ email, password }, ctx) => {
  if (!(await registerLoginAttempt(email))) {
    return { success: false as const, reason: "tooManyAttempts" as const }
  }

  try {
    const user = await authenticateUser(email, password)
    await clearLoginAttempts(email)
    await ctx.session.$create({ userId: user.id, role: user.role as Role })
    return { success: true as const }
  } catch (error) {
    if (error instanceof AuthenticationError) {
      return { success: false as const, reason: "invalidCredentials" as const }
    }
    throw error
  }
})
