// Starts a temporary MongoDB and the production build pointed at it, so tests never touch real data
import { spawn, spawnSync } from "node:child_process"
import { randomBytes } from "node:crypto"
import { setTimeout } from "node:timers/promises"
import { MongoMemoryReplSet } from "mongodb-memory-server"

const port = process.argv[2]
const mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } })

// These take priority over anything in .env
const env = {
  ...process.env,
  DATABASE_URL: mongo.getUri("e2e"),
  SESSION_SECRET_KEY: randomBytes(32).toString("hex"),
}

const push = spawnSync("node_modules/.bin/prisma", ["db", "push", "--skip-generate"], {
  env,
  stdio: "inherit",
})
if (push.status !== 0) {
  await mongo.stop()
  process.exit(1)
}

const app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", port], {
  env,
  stdio: "inherit",
})
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => app.kill())
app.on("exit", async (code) => {
  // Ctrl+C and Playwright signal MongoDB too, so it may already be gone: don't wait long for it
  await Promise.race([mongo.stop().catch(() => {}), setTimeout(3000)])
  process.exit(code ?? 0)
})
