import { resolver } from "@blitzjs/rpc"
import db from "@/db"

export default resolver.pipe(resolver.authorize(), (_, ctx) =>
  db.project.findMany({
    where: { userId: ctx.session.userId },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, description: true, status: true },
  })
)
