import { resolver } from "@blitzjs/rpc"
import db from "@/db"
import { CreateProject } from "../validations"

export default resolver.pipe(
  resolver.zod(CreateProject),
  resolver.authorize(),
  async ({ name, description }, ctx) =>
    db.project.create({
      data: { name, description: description || null, userId: ctx.session.userId },
      select: { id: true },
    })
)
