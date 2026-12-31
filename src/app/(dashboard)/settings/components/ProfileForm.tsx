"use client"
import { useState } from "react"
import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"
import { Form } from "@/src/app/components/Form"
import { LabeledTextField } from "@/src/app/components/LabeledTextField"
import updateProfile from "../mutations/updateProfile"
import { UpdateProfile } from "../validations"

export function ProfileForm({ name }: { name: string }) {
  const [updateProfileMutation] = useMutation(updateProfile, { throwOnError: false })
  const [saved, setSaved] = useState(false)
  const router = useRouter()

  return (
    <>
      <Form
        submitText="Save name"
        schema={UpdateProfile}
        initialValues={{ name }}
        onSubmit={async (values) => {
          setSaved(false)
          await updateProfileMutation(values)
          setSaved(true)
          router.refresh()
        }}
      >
        <LabeledTextField name="name" label="Name" autoComplete="name" />
      </Form>
      <p role="status" className="mt-2 text-sm text-muted-foreground">
        {saved && "Name saved."}
      </p>
    </>
  )
}
