import { useAuthenticatedBlitzContext } from "../blitz-server"

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  // Server-side Blitz helper, not a React hook, despite the name
  // eslint-disable-next-line react-hooks/rules-of-hooks
  await useAuthenticatedBlitzContext({
    redirectAuthenticatedTo: "/dashboard",
  })
  return <>{children}</>
}
