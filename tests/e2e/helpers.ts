import { randomUUID } from "node:crypto"
import { BrowserContext, expect, Page } from "@playwright/test"

export const PASSWORD = "correct-horse-battery"

export async function signUp(page: Page, name = "Ada Lovelace") {
  const email = `${randomUUID()}@example.com`
  await page.goto("/signup")
  await page.getByLabel("Name").fill(name)
  await page.getByLabel("Email").fill(email)
  await page.getByLabel("Password").fill(PASSWORD)
  await page.getByRole("button", { name: "Sign Up" }).click()
  await expect(page).toHaveURL("/dashboard")
  return email
}

export async function logIn(page: Page, email: string, password = PASSWORD) {
  await page.getByLabel("Email").fill(email)
  await page.getByLabel("Password").fill(password)
  await page.getByRole("button", { name: "Sign In" }).click()
}

export async function logOut(page: Page) {
  await page.getByRole("button", { name: "Toggle user menu" }).click()
  await page.getByRole("menuitem", { name: "Logout" }).click()
  await expect(page).toHaveURL("/login")
}

/** Calls the API directly, the way an attacker would, skipping the browser's validation. */
export async function callRpc(page: Page, context: BrowserContext, name: string, params: unknown) {
  const csrf = (await context.cookies()).find((c) => c.name.endsWith("sAntiCsrfToken"))?.value
  return page.evaluate(
    async ([name, params, csrf]) => {
      const response = await fetch(`/api/rpc/${name}`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(csrf ? { "anti-csrf": String(csrf) } : {}),
        },
        body: JSON.stringify({ params, meta: {} }),
      })
      return response.json()
    },
    [name, params, csrf] as const
  )
}
