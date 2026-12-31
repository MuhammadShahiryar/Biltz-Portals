import { expect, test } from "@playwright/test"
import { logIn, logOut, PASSWORD, signUp } from "./helpers"

test("updates the name", async ({ page }) => {
  await signUp(page)
  await page.goto("/settings")
  await page.getByLabel("Name").fill("Grace Hopper")
  await page.getByRole("button", { name: "Save name" }).click()
  await expect(page.getByText("Name saved.")).toBeVisible()
  await page.goto("/dashboard")
  await expect(page.getByText("Welcome back, Grace Hopper.")).toBeVisible()
})

test("changes the password and signs out other devices", async ({ page, browser }) => {
  const email = await signUp(page)
  const otherContext = await browser.newContext()
  const otherPage = await otherContext.newPage()
  await otherPage.goto("/login")
  await logIn(otherPage, email)
  await expect(otherPage).toHaveURL("/dashboard")

  await page.goto("/settings")
  const change = async (current: string) => {
    await page.getByLabel("Current password").fill(current)
    await page.getByLabel("New password").fill("a-brand-new-password")
    await page.getByRole("button", { name: "Change password" }).click()
  }
  await change("not-my-password")
  await expect(page.getByText("That isn't your current password")).toBeVisible()
  await change(PASSWORD)
  await expect(page.getByText("Password changed.")).toBeVisible()

  await otherPage.goto("/dashboard")
  await expect(otherPage).toHaveURL("/login")
  await otherContext.close()

  await page.goto("/dashboard")
  await expect(page).toHaveURL("/dashboard")
  await logOut(page)
  await logIn(page, email, "a-brand-new-password")
  await expect(page).toHaveURL("/dashboard")
})
