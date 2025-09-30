import { useState } from "react"
import { ZodError, ZodSchema } from "zod"
import { toast } from "react-hot-toast"
import { AppError } from "./error-handler"

interface UseFormValidationProps<T> {
  schema: ZodSchema<T>
  onSuccess: (data: T) => Promise<void>
}

export function useFormValidation<T>({ schema, onSuccess }: UseFormValidationProps<T>) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = async (formData: unknown) => {
    try {
      setIsSubmitting(true)
      setErrors({})

      // Validate form data against schema
      const validatedData = schema.parse(formData)

      // Call onSuccess with validated data
      await onSuccess(validatedData)
    } catch (error) {
      if (error instanceof ZodError) {
        // Handle validation errors
        const formattedErrors: Record<string, string> = {}
        error.errors.forEach((err) => {
          if (err.path) {
            formattedErrors[err.path.join(".")] = err.message
          }
        })
        setErrors(formattedErrors)
        
        // Show the first error message
        if (error.errors[0]) {
          toast.error(error.errors[0].message)
        }
      } else if (error instanceof AppError) {
        // Handle application errors
        toast.error(error.message)
      } else {
        // Handle unexpected errors
        console.error("Form submission error:", error)
        toast.error("An unexpected error occurred. Please try again.")
      }
      throw error
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    errors,
    isSubmitting,
    validateForm,
  }
}