"use client"
import { useState } from "react"
import { useMutation } from "@blitzjs/rpc"
import { Form } from "@/src/app/components/Form"
import { LabeledTextField } from "@/src/app/components/LabeledTextField"
import changePassword from "../mutations/changePassword"
import { ChangePassword } from "../validations"

export function ChangePasswordForm() {
  const [changePasswordMutation] = useMutation(changePassword, { throwOnError: false })
  const [saved, setSaved] = useState(false)

  return (
    <>
      <Form
        submitText="Change password"
        schema={ChangePassword}
        initialValues={{ currentPassword: "", newPassword: "" }}
        resetOnSuccess
        onSubmit={async (values) => {
          setSaved(false)
          const result = await changePasswordMutation(values)
          if (!result.success) return { currentPassword: "That isn't your current password" }
          setSaved(true)
        }}
      >
        <LabeledTextField
          name="currentPassword"
          label="Current password"
          type="password"
          autoComplete="current-password"
        />
        <LabeledTextField
          name="newPassword"
          label="New password"
          type="password"
          autoComplete="new-password"
        />
      </Form>
      <p role="status" className="mt-2 text-sm text-muted-foreground">
        {saved && "Password changed. Your other devices have been signed out."}
      </p>
    </>
  )
}
