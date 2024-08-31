"use client"
import { LabeledTextField } from "src/app/components/LabeledTextField"
import { Form, FORM_ERROR } from "src/app/components/Form"
import signup from "../mutations/signup"
import { Signup } from "../validations"
import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"

type SignupFormProps = {
  onSuccess?: () => void
}

export const SignupForm = (props: SignupFormProps) => {
  const [signupMutation] = useMutation(signup)
  const router = useRouter()

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background">
      <div className="max-w-md w-full space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Create an Account</CardTitle>
            <CardDescription>Enter your details to get started.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Form
              submitText="Sign Up"
              schema={Signup}
              initialValues={{ email: "", password: "", name: "" }}
              onSubmit={async (values) => {
                try {
                  console.log(`values :: `, values)
                  await signupMutation(values)
                  router.refresh()
                  router.push("/login")
                } catch (error: any) {
                  console.error(`error :: `, error)
                  if (error.code === "P2002" && error.meta?.target?.includes("email")) {
                    // This error comes from Prisma
                    return { email: "This email is already being used" }
                  } else {
                    return { [FORM_ERROR]: error.toString() }
                  }
                }
              }}
            >
              <div className="grid grid-cols-1 gap-4">
                <LabeledTextField name="name" label="Name" placeholder="Name" />
                <LabeledTextField name="email" label="Email" placeholder="Email" />
                <LabeledTextField
                  name="password"
                  label="Password"
                  placeholder="Password"
                  type="password"
                />
              </div>
            </Form>
          </CardContent>
          <CardFooter></CardFooter>
        </Card>
        <div className="text-center text-sm text-muted-foreground" style={{ marginTop: "1rem" }}>
          Or <a href="/login">Sign In</a>
        </div>
      </div>
    </div>
  )
}
