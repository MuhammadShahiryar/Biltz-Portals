import { expect, test } from "@playwright/test"
import { callRpc, signUp } from "./helpers"

test("adds, updates and deletes a project", async ({ page }) => {
  await signUp(page)
  await page.goto("/projects")
  await page.getByLabel("Project name").fill("Portfolio site")
  await page.getByLabel("Description (optional)").fill("Built with Next.js")
  await page.getByRole("button", { name: "Add project" }).click()
  await expect(page.getByRole("heading", { name: "Portfolio site" })).toBeVisible()
  await expect(page.getByLabel("Project name")).toHaveValue("")

  const status = page.getByLabel("Status of Portfolio site")
  await status.selectOption("Active")
  await expect(status).toBeEnabled()
  await page.reload()
  await expect(status).toHaveValue("ACTIVE")

  await page.goto("/dashboard")
  await expect(page.getByText("Active projects").locator("..")).toContainText("1")

  await page.goto("/projects")
  page.on("dialog", (dialog) => dialog.accept())
  await page.getByRole("button", { name: "Delete Portfolio site" }).click()
  await expect(page.getByText("No projects yet")).toBeVisible()
})

test("keeps people out of each other's projects", async ({ page, context, browser }) => {
  await signUp(page)
  const created = await callRpc(page, context, "createProject", {
    name: "Private plans",
    description: "",
  })
  const { id } = created.result

  const otherContext = await browser.newContext()
  const otherPage = await otherContext.newPage()
  await signUp(otherPage, "Mallory")
  await otherPage.goto("/projects")
  await expect(otherPage.getByText("No projects yet")).toBeVisible()

  const update = { id, status: "COMPLETED" }
  const updated = await callRpc(otherPage, otherContext, "updateProjectStatus", update)
  expect(updated.error.name).toBe("NotFoundError")
  const deleted = await callRpc(otherPage, otherContext, "deleteProject", { id })
  expect(deleted.error.name).toBe("NotFoundError")
  await otherContext.close()

  await page.goto("/projects")
  await expect(page.getByLabel("Status of Private plans")).toHaveValue("PLANNED")
})
