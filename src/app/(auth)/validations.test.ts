import { describe, expect, it } from "vitest"
import { Login, Signup } from "./validations"

const valid = { name: " Ada Lovelace ", email: " Ada@Example.com ", password: " long password " }

describe("Signup", () => {
  it("tidies the name and email but leaves the password untouched", () => {
    expect(Signup.parse(valid)).toEqual({
      name: "Ada Lovelace",
      email: "ada@example.com",
      password: " long password ",
    })
  })

  it("rejects a missing or short password", () => {
    expect(Signup.safeParse({ ...valid, password: undefined }).success).toBe(false)
    expect(Signup.safeParse({ ...valid, password: "short" }).success).toBe(false)
  })

  it("drops fields a user must not set", () => {
    expect(Signup.parse({ ...valid, role: "ADMIN" })).not.toHaveProperty("role")
  })
})

describe("Login", () => {
  it("rejects query objects in place of strings", () => {
    expect(Login.safeParse({ email: { not: "" }, password: "x" }).success).toBe(false)
  })
})
