"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { forgotPassword, clearError } from "@/lib/features/auth/authSlice"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import toast from "react-hot-toast"

export default function ForgotPasswordPage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { isLoading, error } = useAppSelector((state) => state.auth)

  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    if (error) {
      toast.error(error)
      dispatch(clearError())
    }
  }, [error, dispatch])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email) {
      toast.error("Please enter your email address")
      return
    }

    try {
      await dispatch(forgotPassword(email)).unwrap()
      setIsSubmitted(true)
      toast.success("Password reset link sent to your email!")
    } catch (error) {
      // Error handled by useEffect
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="max-w-md w-full space-y-8 text-center">
          <div className="text-left">
            <Logo className="h-10 flex justify-center items-center" />
          </div>

          <div className="space-y-4">
            <h1 className="text-2xl font-semibold text-foreground">Check your email!</h1>
            <p className="text-muted-foreground">
              {"We've sent a password reset link to "}
              <span className="font-medium">{email}</span>
            </p>
          </div>

          <div className="space-y-4">
            <Button onClick={() => setIsSubmitted(false)} variant="outline" className="w-full">
              Try another email
            </Button>
            <Link href="/auth/login">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Back to Login</Button>
            </Link>
          </div>
        </div>
      </div>
    )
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
          <h1 className="text-2xl font-semibold text-foreground">Forgot your password?</h1>
          <p className="text-muted-foreground">
            Please enter the email address associated with your account, and we'll email you a link to reset your
            password.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
              Email address
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full"
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isLoading ? "Sending..." : "Reset Password"}
          </Button>

          <div className="text-center">
            <Link href="/auth/login" className="text-sm text-primary hover:text-primary/80">
              Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
