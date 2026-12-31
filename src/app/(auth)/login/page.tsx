import type { Metadata } from "next"
import Link from "next/link"
import { AuthCard } from "../components/AuthCard"
import { LoginForm } from "../components/LoginForm"

export const metadata: Metadata = { title: "Sign in" }

export default function LoginPage() {
  return (
    <AuthCard
      title="Sign In"
      description="Enter your email and password to access your account."
      footer={
        <>
          No account yet?{" "}
          <Link href="/signup" className="underline underline-offset-4">
            Sign Up
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthCard>
  )
}
