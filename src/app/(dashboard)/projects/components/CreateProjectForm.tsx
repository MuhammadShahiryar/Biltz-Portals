"use client"
import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"
import { Form } from "@/src/app/components/Form"
import { LabeledTextField } from "@/src/app/components/LabeledTextField"
import createProject from "../mutations/createProject"
import { CreateProject } from "../validations"

export function CreateProjectForm() {
  const [createProjectMutation] = useMutation(createProject, { throwOnError: false })
  const router = useRouter()

  return (
    <Form
      submitText="Add project"
      schema={CreateProject}
      initialValues={{ name: "", description: "" }}
      resetOnSuccess
      onSubmit={async (values) => {
        await createProjectMutation(values)
        router.refresh()
      }}
    >
      <LabeledTextField name="name" label="Project name" />
      <LabeledTextField name="description" label="Description (optional)" />
    </Form>
  )
}
