"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function RoleSelectionPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [selectedRole, setSelectedRole] = useState<"customer" | "service_provider" | null>(null)

  const email = searchParams.get("email")

  useEffect(() => {
    if (!email) {
      router.push("/auth/register")
    }
  }, [email, router])

  const handleRoleSelect = (role: "customer" | "service_provider") => {
    setSelectedRole(role)
    // Store role in localStorage temporarily
    localStorage.setItem("selectedRole", role)
    // Redirect to register with role
    router.push(`/auth/register?role=${role}&email=${encodeURIComponent(email || "")}`)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Logo */}
        <div className="text-center">
          <Logo className="h-10 mx-auto flex justify-center items-center" />
        </div>

        {/* Header */}
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold text-foreground">Select a Role</h1>
          <p className="text-muted-foreground">
            Choose the option that best describes you so we can tailor your experience.
          </p>
        </div>

        {/* Role Options */}
        <div className="space-y-4">
          <Button
            onClick={() => handleRoleSelect("customer")}
            variant="outline"
            className="w-full h-16 text-left justify-between bg-red-50 border-red-200 hover:bg-red-100 text-primary"
          >
            <span className="text-base font-medium">{"I'm a Customer"}</span>
            <ArrowRight className="h-5 w-5" />
          </Button>

          <Button
            onClick={() => handleRoleSelect("service_provider")}
            variant="outline"
            className="w-full h-16 text-left justify-between hover:bg-muted"
          >
            <span className="text-base font-medium">{"I'm a Service Provider"}</span>
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
