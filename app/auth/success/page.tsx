"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAppSelector } from "@/lib/hooks"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default function SuccessPage() {
  const router = useRouter()
  const { isAuthenticated, user } = useAppSelector((state) => state.auth)

  useEffect(() => {
    // Check authentication state first
    if (!isAuthenticated) {
      router.replace("/auth/login")
      return
    }

    // Only start redirect timer if authenticated
    const timer = setTimeout(() => {
      router.replace("/dashboard")
    }, 500)

    return () => clearTimeout(timer)
  }, [isAuthenticated, router])

  // If not authenticated, don't render anything
  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* Logo */}
        <div className="text-left">
          <Logo className="h-10 flex justify-center items-center" />
        </div>

        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-success-foreground" />
          </div>
        </div>

        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold text-foreground">Account Created Successfully!</h1>
          <p className="text-muted-foreground">
            Your email has been verified. You will be redirected to the dashboard in a few seconds.
          </p>
        </div>

        {/* Go to Dashboard Button */}
        <Button
          onClick={() => router.replace("/dashboard")}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Go To Dashboard Now
        </Button>
      </div>
    </div>
  )
}
