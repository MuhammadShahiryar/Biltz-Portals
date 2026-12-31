import { resolver } from "@blitzjs/rpc"
import db from "@/db"
import { UpdateProfile } from "../validations"

export default resolver.pipe(
  resolver.zod(UpdateProfile),
  resolver.authorize(),
  async ({ name }, ctx) => {
    await db.user.update({ where: { id: ctx.session.userId }, data: { name } })
  }
)
