import type { Metadata } from "next"
import Link from "next/link"
import { AuthCard } from "../components/AuthCard"
import { SignupForm } from "../components/SignupForm"

export const metadata: Metadata = { title: "Sign up" }

export default function SignupPage() {
  return (
    <AuthCard
      title="Create an Account"
      description="Enter your details to get started."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="underline underline-offset-4">
            Sign In
          </Link>
        </>
      }
    >
      <SignupForm />
    </AuthCard>
  )
}
