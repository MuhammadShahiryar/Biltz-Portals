import { SecurePassword } from "@blitzjs/auth/secure-password"
import { resolver } from "@blitzjs/rpc"
import db, { Prisma } from "@/db"
import { Role } from "@/types"
import { Signup } from "../validations"

export default resolver.pipe(resolver.zod(Signup), async ({ name, email, password }, ctx) => {
  const hashedPassword = await SecurePassword.hash(password)

  try {
    const user = await db.user.create({
      data: { name, email, hashedPassword },
      select: { id: true, role: true },
    })
    await ctx.session.$create({ userId: user.id, role: user.role as Role })
    return { success: true as const }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { success: false as const }
    }
    throw error
  }
})
