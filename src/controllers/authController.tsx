import type { Request, Response } from "express"
import jwt, { Secret, SignOptions } from "jsonwebtoken"
import crypto from "crypto"
import User, { IUser } from "../models/User"
import { emailService } from "../services/emailService"
import { generateVerificationCode } from "../utils/helpers"

// Generate JWT token
const generateToken = (userId: string): string => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables")
  }
  return jwt.sign({ id: userId }, process.env.JWT_SECRET as Secret, { expiresIn: "1h"
  } as SignOptions)
}

// Set JWT cookie
const setTokenCookie = (res: Response, token: string) => {
  const cookieOptions = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
  }

  res.cookie("token", token, cookieOptions)
}

export const register = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password, role } = req.body

    console.log("[DMP]Registration attempt for:", email)

    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: "User already exists with this email" })
    }

    // Generate verification code
    const verificationCode = generateVerificationCode()
    const verificationExpires = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes

    console.log("[DMP]Generated verification code:", verificationCode)

    // Create user
    const user = new User({
      name: `${firstName} ${lastName}`,
      email,
      passwordHash: password, // Will be hashed by pre-save middleware
      role,
      emailVerificationToken: verificationCode,
      emailVerificationExpires: verificationExpires,
    })

    await user.save()
    console.log("[DMP]User created successfully")

    try {
      console.log("[DMP]Attempting to send verification email...")
      await emailService.sendVerificationEmail(email, verificationCode, user.name)
      console.log("[DMP]Verification email sent successfully")
    } catch (emailError) {
      console.error("[DMP]Failed to send verification email:", emailError)
      // Don't fail registration if email fails, but log the error
      console.error("[DMP]Email configuration check - HOST:", process.env.EMAIL_HOST)
      console.error("[DMP]Email configuration check - USER:", process.env.EMAIL_USER ? "SET" : "NOT SET")
      console.error("[DMP]Email configuration check - PASS:", process.env.EMAIL_PASS ? "SET" : "NOT SET")
    }

    // Generate token
    const token = generateToken(user._id.toString())
    setTokenCookie(res, token)

    res.status(201).json({
      message: "User registered successfully. Please check your email for verification code.",
      token, // Add token to response
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    })
  } catch (error: any) {
    console.error("[DMP]Registration error:", error)
    res.status(500).json({ message: "Server error during registration" })
  }
}

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password, rememberMe } = req.body

    // Find user and include password for comparison
    const user = await User.findOne({ email }).select("+passwordHash") as IUser | null
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" })
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" })
    }

    // Check if email is verified
    if (!user.isEmailVerified) {
      return res.status(401).json({
        message: "Please verify your email before logging in",
        requiresVerification: true,
      })
    }

    // Update last login
    user.lastLogin = new Date()
    await user.save()

    // Generate token
    const token = generateToken(user._id.toString())
    setTokenCookie(res, token)

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isOnline: user.isOnline,
        createdAt: user.createdAt,
      },
    })
  } catch (error: any) {
    console.error("Login error:", error)
    res.status(500).json({ message: "Server error during login" })
  }
}

export const logout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("token")
    res.json({ message: "Logged out successfully" })
  } catch (error: any) {
    console.error("Logout error:", error)
    res.status(500).json({ message: "Server error during logout" })
  }
}

export const verifyEmail = async (req: Request, res: Response) => {
  try {
    const { email, code } = req.body

    const user = await User.findOne({
      email,
      emailVerificationToken: code,
      emailVerificationExpires: { $gt: Date.now() },
    })

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired verification code" })
    }

    // Mark email as verified
    user.isEmailVerified = true
    user.emailVerificationToken = undefined
    user.emailVerificationExpires = undefined
    await user.save()

    try {
      await emailService.sendWelcomeEmail(user.email, user.name)
    } catch (emailError) {
      console.error("Failed to send welcome email:", emailError)
      // Don't fail verification if welcome email fails
    }

    // Generate token for automatic login
    const token = generateToken(user._id.toString())
    setTokenCookie(res, token)

    res.json({
      message: "Email verified successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isOnline: user.isOnline,
        createdAt: user.createdAt,
      },
    })
  } catch (error: any) {
    console.error("Email verification error:", error)
    res.status(500).json({ message: "Server error during email verification" })
  }
}

export const resendVerification = async (req: Request, res: Response) => {
  try {
    const { email } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    if (user.isEmailVerified) {
      return res.status(400).json({ message: "Email is already verified" })
    }

    // Generate new verification code
    const verificationCode = generateVerificationCode()
    const verificationExpires = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes

    user.emailVerificationToken = verificationCode
    user.emailVerificationExpires = verificationExpires
    await user.save()

    try {
      await emailService.sendVerificationEmail(email, verificationCode, user.name)
    } catch (emailError) {
      console.error("Failed to send verification email:", emailError)
      return res.status(500).json({ message: "Failed to send verification email" })
    }

    res.json({ message: "Verification code sent successfully" })
  } catch (error: any) {
    console.error("Resend verification error:", error)
    res.status(500).json({ message: "Server error during resend verification" })
  }
}

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      // Don't reveal if user exists or not
      return res.json({ message: "If an account with that email exists, a password reset link has been sent." })
    }

    const resetToken = crypto.randomBytes(32).toString("hex")
    const resetExpires = new Date(Date.now() + 60 * 60 * 1000) // 1 hour

    user.passwordResetToken = resetToken
    user.passwordResetExpires = resetExpires
    await user.save()

    try {
      await emailService.sendPasswordResetEmail(email, resetToken, user.name)
    } catch (emailError) {
      console.error("Failed to send reset email:", emailError)
      user.passwordResetToken = undefined
      user.passwordResetExpires = undefined
      await user.save()
      return res.status(500).json({ message: "Failed to send reset email" })
    }

    res.json({ message: "If an account with that email exists, a password reset link has been sent." })
  } catch (error: any) {
    console.error("Forgot password error:", error)
    res.status(500).json({ message: "Server error during password reset request" })
  }
}

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { token, password } = req.body

    const user = await User.findOne({
      passwordResetToken: token,
      passwordResetExpires: { $gt: Date.now() },
    })

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired reset token" })
    }

    // Update password
    user.passwordHash = password // Will be hashed by pre-save middleware
    user.passwordResetToken = undefined
    user.passwordResetExpires = undefined
    await user.save()

    try {
      await emailService.sendPasswordChangeNotification(user.email, user.name)
    } catch (emailError) {
      console.error("Failed to send password change notification:", emailError)
      // Don't fail password reset if notification email fails
    }

    res.json({ message: "Password reset successfully" })
  } catch (error: any) {
    console.error("Reset password error:", error)
    res.status(500).json({ message: "Server error during password reset" })
  }
}

export const getCurrentUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.user?.userId)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isOnline: user.isOnline,
        createdAt: user.createdAt,
      },
    })
  } catch (error: any) {
    console.error("Get current user error:", error)
    res.status(500).json({ message: "Server error getting user" })
  }
}

export const refreshToken = async (req: Request, res: Response) => {
  try {
    const token = req.cookies.token
    if (!token) {
      return res.status(401).json({ message: "No token provided" })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string }
    const user = await User.findById(decoded.userId)

    if (!user) {
      return res.status(401).json({ message: "Invalid token" })
    }

    // Generate new token
    const newToken = generateToken(user._id.toString())
    setTokenCookie(res, newToken)

    res.json({
      token: newToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isOnline: user.isOnline,
        createdAt: user.createdAt,
      },
    })
  } catch (error: any) {
    console.error("Refresh token error:", error)
    res.status(401).json({ message: "Invalid token" })
  }
}


console.log("ENV check:", {
  EMAIL_HOST: process.env.EMAIL_HOST ? "SET" : "NOT Found host",
  EMAIL_PORT: process.env.EMAIL_PORT ? process.env.EMAIL_PORT : "NOT FOUND PORT",
  EMAIL_USER: process.env.EMAIL_USER ? "SET" : "NOT FOUND USER",
  EMAIL_PASS: process.env.EMAIL_PASS ? "SET" : "NOT FOUND PASS",
});