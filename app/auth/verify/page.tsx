"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { verifyEmail, clearAuth } from "@/lib/features/auth/authSlice"
import { authAPI } from "@/lib/features/auth/authAPI"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import toast from "react-hot-toast"

export default function VerifyPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const dispatch = useAppDispatch()
  const { isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth)

  const email = searchParams.get("email") || ""
  const [code, setCode] = useState(["", "", "", "", "", ""])
  const [isResending, setIsResending] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (!email) {
      router.push("/auth/register")
    }
  }, [email, router])

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/auth/success")
    }
  }, [isAuthenticated, router])

  useEffect(() => {
    if (error) {
      toast.error(error)
      dispatch(clearAuth())
    }
  }, [error, dispatch])

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return

    const newCode = [...code]
    newCode[index] = value

    setCode(newCode)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const verificationCode = code.join("")

    if (verificationCode.length !== 6) {
      toast.error("Please enter the complete 6-digit code")
      return
    }

    try {
      await dispatch(verifyEmail({ email, code: verificationCode })).unwrap()
      toast.success("Email verified successfully!")
      router.push("/auth/success")
    } catch (error) {
      // Error handled by useEffect
    }
  }

  const handleResendCode = async () => {
    if (!email) return

    setIsResending(true)
    try {
      await authAPI.resendVerificationCode(email)
      toast.success("Verification code sent!")
    } catch (error: any) {
      toast.error(error.message || "Failed to resend code")
    } finally {
      setIsResending(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Logo */}
        <div className="text-left">
          <Logo className="h-10 flex justify-center items-center" />
        </div>

        {/* Header */}
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold text-foreground">Please check your email!</h1>
          <p className="text-muted-foreground">
            {"We've emailed a 6-digit confirmation code to "}
            <span className="font-medium">{email}</span>
            {", please enter the code in below box to verify your email."}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Code Input */}
          <div className="flex justify-center space-x-2">
            {code.map((digit, index) => (
              <Input
                key={index}
                ref={(el) => { inputRefs.current[index] = el }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleCodeChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-12 text-center text-lg font-semibold"
                placeholder= ""
              />
            ))}
          </div>

          {/* Verify Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isLoading ? "Verifying..." : "Verify"}
          </Button>

          {/* Resend Code */}
          <div className="text-center">
            <span className="text-sm text-muted-foreground">{"Don't have a code? "}</span>
            <button
              type="button"
              onClick={handleResendCode}
              disabled={isResending}
              className="text-sm text-primary hover:text-primary/80 disabled:opacity-50"
            >
              {isResending ? "Sending..." : "Resend code"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
