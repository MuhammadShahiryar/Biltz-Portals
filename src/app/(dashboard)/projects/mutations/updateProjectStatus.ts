import { resolver } from "@blitzjs/rpc"
import { NotFoundError } from "blitz"
import db from "@/db"
import { UpdateProjectStatus } from "../validations"

export default resolver.pipe(
  resolver.zod(UpdateProjectStatus),
  resolver.authorize(),
  async ({ id, status }, ctx) => {
    // Matching on userId as well keeps people out of each other's projects
    const { count } = await db.project.updateMany({
      where: { id, userId: ctx.session.userId },
      data: { status },
    })
    if (count === 0) throw new NotFoundError()
  }
)
