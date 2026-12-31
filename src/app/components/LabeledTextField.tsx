"use client"
import { useFormContext } from "react-hook-form"
import { Input, InputProps } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface LabeledTextFieldProps extends InputProps {
  name: string
  label: string
}

export function LabeledTextField({ label, name, ...props }: LabeledTextFieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext()
  const message = errors[name]?.message
  const errorId = `${name}-error`

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        aria-invalid={!!message}
        aria-describedby={message ? errorId : undefined}
        {...register(name)}
        {...props}
      />
      {message && (
        <p id={errorId} role="alert" className="text-sm text-red-700">
          {String(message)}
        </p>
      )}
    </div>
  )
}
