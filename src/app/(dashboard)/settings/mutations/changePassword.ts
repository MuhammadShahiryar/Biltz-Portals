import { SecurePassword } from "@blitzjs/auth/secure-password"
import { resolver } from "@blitzjs/rpc"
import { AuthenticationError } from "blitz"
import db from "@/db"
import { ChangePassword } from "../validations"

export default resolver.pipe(
  resolver.zod(ChangePassword),
  resolver.authorize(),
  async ({ currentPassword, newPassword }, ctx) => {
    const user = await db.user.findUniqueOrThrow({ where: { id: ctx.session.userId } })

    try {
      await SecurePassword.verify(user.hashedPassword, currentPassword)
    } catch (error) {
      if (error instanceof AuthenticationError) return { success: false as const }
      throw error
    }

    const hashedPassword = await SecurePassword.hash(newPassword)
    await db.user.update({ where: { id: user.id }, data: { hashedPassword } })

    // Sign out everywhere except this device
    await db.session.deleteMany({
      where: { userId: user.id, handle: { not: ctx.session.$handle ?? "" } },
    })
    return { success: true as const }
  }
)
