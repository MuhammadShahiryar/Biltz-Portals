import db from "@/db"

const MAX_ATTEMPTS = 10
const WINDOW_MS = 15 * 60 * 1000

/**
 * Counts an attempt and returns whether it may go ahead. Counting before the password is checked
 * means parallel requests can't slip past the limit.
 */
export async function registerLoginAttempt(email: string) {
  const now = new Date()
  await db.loginAttempt.deleteMany({ where: { expiresAt: { lte: now } } })
  const { count } = await db.loginAttempt.upsert({
    where: { email },
    create: { email, count: 1, expiresAt: new Date(now.getTime() + WINDOW_MS) },
    update: { count: { increment: 1 } },
  })
  return count <= MAX_ATTEMPTS
}

export async function clearLoginAttempts(email: string) {
  await db.loginAttempt.deleteMany({ where: { email } })
}
