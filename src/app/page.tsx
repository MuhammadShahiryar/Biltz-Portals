import { redirect } from "next/navigation"
import getCurrentUser from "@/src/app/users/queries/getCurrentUser"
import { invoke, useAuthenticatedBlitzContext } from "@/src/app/blitz-server"
export default async function Home() {
  const currentUser = await invoke(getCurrentUser, null)
  console.log(`currentUser :: `, currentUser);
  await useAuthenticatedBlitzContext({
    redirectAuthenticatedTo: "/dashboard",
  })

  if (!currentUser) {
    redirect("/login")
  }
  return <></>
}
