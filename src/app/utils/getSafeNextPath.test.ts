import { describe, expect, it } from "vitest"
import { DEFAULT_PATH, getSafeNextPath } from "./getSafeNextPath"

const origin = "https://app.example"

describe("getSafeNextPath", () => {
  it("keeps paths on this site", () => {
    expect(getSafeNextPath("/settings?tab=1#top", origin)).toBe("/settings?tab=1#top")
  })

  it.each([
    null,
    "",
    "javascript:alert(1)",
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "/.//evil.example",
    "/\t/evil.example",
  ])("falls back to the dashboard for %j", (next) => {
    expect(getSafeNextPath(next, origin)).toBe(DEFAULT_PATH)
  })
})
