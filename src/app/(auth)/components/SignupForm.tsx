"use client"
import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"
import { Form } from "@/src/app/components/Form"
import { LabeledTextField } from "@/src/app/components/LabeledTextField"
import signup from "../mutations/signup"
import { Signup } from "../validations"

export function SignupForm() {
  // The form shows its own errors, so keep them away from the error boundary
  const [signupMutation] = useMutation(signup, { throwOnError: false })
  const router = useRouter()

  return (
    <Form
      submitText="Sign Up"
      schema={Signup}
      initialValues={{ name: "", email: "", password: "" }}
      onSubmit={async (values) => {
        const result = await signupMutation(values)
        if (!result.success) return { email: "This email is already being used" }
        router.push("/dashboard")
        router.refresh()
      }}
    >
      <LabeledTextField name="name" label="Name" autoComplete="name" />
      <LabeledTextField name="email" label="Email" type="email" autoComplete="email" />
      <LabeledTextField
        name="password"
        label="Password"
        type="password"
        autoComplete="new-password"
      />
    </Form>
  )
}
