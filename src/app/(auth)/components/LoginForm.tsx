"use client"
import { useMutation } from "@blitzjs/rpc"
import type { Route } from "next"
import { useRouter, useSearchParams } from "next/navigation"
import { Form, FORM_ERROR } from "@/src/app/components/Form"
import { LabeledTextField } from "@/src/app/components/LabeledTextField"
import { getSafeNextPath } from "@/src/app/utils/getSafeNextPath"
import login from "../mutations/login"
import { Login } from "../validations"

const ERROR_MESSAGES = {
  invalidCredentials: "Sorry, those credentials are invalid",
  tooManyAttempts: "Too many attempts. Please try again in 15 minutes.",
}

export function LoginForm() {
  // The form shows its own errors, so keep them away from the error boundary
  const [loginMutation] = useMutation(login, { throwOnError: false })
  const router = useRouter()
  const next = useSearchParams()?.get("next")

  return (
    <Form
      submitText="Sign In"
      schema={Login}
      initialValues={{ email: "", password: "" }}
      onSubmit={async (values) => {
        const result = await loginMutation(values)
        if (!result.success) return { [FORM_ERROR]: ERROR_MESSAGES[result.reason] }
        router.push(getSafeNextPath(next, window.location.origin) as Route)
        router.refresh()
      }}
    >
      <LabeledTextField name="email" label="Email" type="email" autoComplete="email" />
      <LabeledTextField
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
      />
    </Form>
  )
}
