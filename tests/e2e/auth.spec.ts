import { expect, test } from "@playwright/test"
import { callRpc, logIn, logOut, PASSWORD, signUp } from "./helpers"

for (const path of ["/", "/dashboard", "/projects", "/settings"]) {
  test(`${path} sends signed-out visitors to login`, async ({ page }) => {
    await page.goto(path)
    await expect(page).toHaveURL("/login")
  })
}

test("signs up, out and back in", async ({ page }) => {
  const email = await signUp(page)
  await expect(page.getByText("Welcome back, Ada Lovelace.")).toBeVisible()
  await logOut(page)
  await logIn(page, email)
  await expect(page).toHaveURL("/dashboard")
})

test("shows validation errors and rejects a duplicate email", async ({ page }) => {
  const email = await signUp(page)
  await logOut(page)
  await page.goto("/signup")
  await page.getByRole("button", { name: "Sign Up" }).click()
  await expect(page.getByLabel("Email")).toHaveAttribute("aria-invalid", "true")

  await page.getByLabel("Name").fill("Someone Else")
  await page.getByLabel("Email").fill(email)
  await page.getByLabel("Password").fill(PASSWORD)
  await page.getByRole("button", { name: "Sign Up" }).click()
  await expect(page.getByText("This email is already being used")).toBeVisible()
})

test("blocks further logins after too many wrong passwords", async ({ page }) => {
  const email = await signUp(page)
  await logOut(page)
  for (let attempt = 0; attempt < 10; attempt++) {
    await logIn(page, email, `wrong-${attempt}`)
    await expect(page.getByText("those credentials are invalid")).toBeVisible()
  }
  await logIn(page, email)
  await expect(page.getByText("Too many attempts")).toBeVisible()
})

for (const [next, expected] of [
  ["/settings", "/settings"],
  ["https://example.com", "/dashboard"],
  ["//example.com", "/dashboard"],
  ["javascript:alert(1)", "/dashboard"],
]) {
  test(`login with next=${next} goes to ${expected}`, async ({ page }) => {
    const email = await signUp(page)
    await logOut(page)
    await page.goto(`/login?next=${encodeURIComponent(next)}`)
    await logIn(page, email)
    await expect(page).toHaveURL(expected)
  })
}

test("the API validates input and never returns password hashes", async ({ page, context }) => {
  await signUp(page)
  await logOut(page)

  const invalid = await callRpc(page, context, "login", { email: { not: "" }, password: "x" })
  expect(invalid.error.name).toBe("ZodError")

  const signup = await callRpc(page, context, "signup", {
    name: "Mallory",
    email: `${Date.now()}@example.com`,
    password: PASSWORD,
    role: "ADMIN",
  })
  expect(signup.result).toEqual({ success: true })
})

test("forms can't be submitted before the page is ready", async ({ browser }) => {
  // Otherwise the browser would send the password in the URL
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto("/login")
  await expect(page.getByLabel("Password")).toBeDisabled()
  await expect(page.getByRole("button", { name: "Sign In" })).toBeDisabled()
  await expect(page.locator("form")).toHaveAttribute("method", "post")
  await context.close()
})

test("sets security headers", async ({ request }) => {
  const headers = (await request.get("/login")).headers()
  expect(headers["x-frame-options"]).toBe("DENY")
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'")
  expect(headers["x-powered-by"]).toBeUndefined()
})
