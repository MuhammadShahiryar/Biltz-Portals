import { resolver } from "@blitzjs/rpc"
import { NotFoundError } from "blitz"
import db from "@/db"
import { DeleteProject } from "../validations"

export default resolver.pipe(
  resolver.zod(DeleteProject),
  resolver.authorize(),
  async ({ id }, ctx) => {
    const { count } = await db.project.deleteMany({ where: { id, userId: ctx.session.userId } })
    if (count === 0) throw new NotFoundError()
  }
)
