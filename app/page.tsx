"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { getCurrentUser, registerUser } from "@/lib/features/auth/authSlice"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { toast } from "react-hot-toast"

export default function HomePage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { isAuthenticated, isLoading, user } = useAppSelector((state) => state.auth)

  useEffect(() => {
    // Try to get current user on app load
    dispatch(getCurrentUser())
  }, [dispatch])

  useEffect(() => {
    if (isAuthenticated && user) {
      router.push("/dashboard")
    }
  }, [isAuthenticated, user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const formData = {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        role: 'customer' as const
      }
      const result = await dispatch(registerUser(formData)).unwrap()
      toast.success("Registration successful! Please check your email to verify your account.")

      // Redirect to verify page with email
      router.push(`/auth/verify?email=${encodeURIComponent(formData.email)}`)
    } catch (error) {
      // Error handled by useEffect
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-12 text-center">
        {/* Logo */}
        <div className="flex items-center justify-center flex-col space-y-8">
          <Logo className="h-16 mx-auto" />

          {/* Heading and Description */}
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold text-gray-900">Select a Role</h1>
            <p className="text-gray-600 text-base leading-relaxed">
              Choose the option that best describes you so we can tailor your experience.
            </p>
          </div>
        </div>

        {/* Role Selection Buttons */}
        <div className="space-y-4">
          <Button
            onClick={() => router.push("/auth/register?role=customer")}
            className="w-full h-14 font-medium text-lg rounded-xl shadow-sm transition-all duration-200 cursor-pointer"
            style={{
              backgroundColor: "rgba(238, 54, 56, 0.1)",
              border: "1px solid #EE3638",
              color: "#EE3638",
            }}
          >
            <span>I'm a Customer</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <Button
            onClick={() => router.push("/auth/register?role=service_provider")}
            className="w-full h-14 font-medium text-lg rounded-xl shadow-sm transition-all duration-200 cursor-pointer"
            style={{
              backgroundColor: "#F9FAFB",
              border: "1px solid #EAEAEA",
              color: "#374151",
            }}
          >
            <span>I'm a Service Provider</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
