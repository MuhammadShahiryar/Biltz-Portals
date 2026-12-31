"use client"
import { ReactNode, useSyncExternalStore } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { FieldValues, FormProvider, Path, useForm, UseFormProps } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"

/** Return this key from `onSubmit` to show an error for the whole form rather than one field. */
export const FORM_ERROR = "FORM_ERROR"

const noSubscription = () => () => {}

/** False in the server-rendered HTML, true once React is running in the browser. */
const useHydrated = () =>
  useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  )

type SubmitErrors = Record<string, string>

interface FormProps<S extends z.ZodType<FieldValues, FieldValues>> {
  children: ReactNode
  submitText: string
  schema: S
  initialValues: UseFormProps<z.input<S>>["defaultValues"]
  /** Return errors by field name to keep the form open. Thrown errors show a generic message. */
  onSubmit: (values: z.output<S>) => Promise<SubmitErrors | void>
  resetOnSuccess?: boolean
  className?: string
}

export function Form<S extends z.ZodType<FieldValues, FieldValues>>({
  children,
  submitText,
  schema,
  initialValues,
  onSubmit,
  resetOnSuccess = false,
  className,
}: FormProps<S>) {
  const form = useForm<z.input<S>, unknown, z.output<S>>({
    resolver: zodResolver(schema),
    defaultValues: initialValues,
  })
  const { errors, isSubmitting } = form.formState
  const hydrated = useHydrated()

  const submit = form.handleSubmit(async (values) => {
    let submitErrors: SubmitErrors | void
    try {
      submitErrors = await onSubmit(values)
    } catch {
      submitErrors = { [FORM_ERROR]: "Something went wrong. Please try again." }
    }

    if (!submitErrors) {
      if (resetOnSuccess) form.reset()
      return
    }
    for (const [key, message] of Object.entries(submitErrors)) {
      form.setError(key === FORM_ERROR ? "root" : (key as Path<z.input<S>>), { message })
    }
  })

  return (
    <FormProvider {...form}>
      {/* Before hydration the browser would submit the form itself, and by default that puts the
          fields, passwords included, in the URL. So it stays disabled until then, and uses POST. */}
      <form method="post" onSubmit={submit} noValidate className={className}>
        <fieldset disabled={!hydrated || isSubmitting} className="min-w-0 space-y-4">
          {children}

          {errors.root?.message && (
            <p role="alert" className="text-sm text-red-700">
              {String(errors.root.message)}
            </p>
          )}

          <Button className="w-full" type="submit">
            {submitText}
          </Button>
        </fieldset>
      </form>
    </FormProvider>
  )
}
