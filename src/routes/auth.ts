import express from "express"
import { body } from "express-validator"
import {
  register,
  login,
  logout,
  verifyEmail,
  resendVerification,
  forgotPassword,
  resetPassword,
  getCurrentUser,
  refreshToken,
} from "../controllers/authController"
import { auth } from "../middleware/auth"
import { validate } from "../middleware/validate"

const router = express.Router()

// Validation rules
const registerValidation = [
  body("firstName").trim().isLength({ min: 1 }).withMessage("First name is required"),
  body("lastName").trim().isLength({ min: 1 }).withMessage("Last name is required"),
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("role").isIn(["customer", "service_provider"]).withMessage("Valid role is required"),
]

const loginValidation = [
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
]

const verifyEmailValidation = [
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("code").isLength({ min: 6, max: 6 }).withMessage("Verification code must be 6 digits"),
]

const forgotPasswordValidation = [body("email").isEmail().normalizeEmail().withMessage("Valid email is required")]

const resetPasswordValidation = [
  body("token").notEmpty().withMessage("Reset token is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
]

// Routes
router.post("/register", registerValidation, validate, register)
router.post("/login", loginValidation, validate, login)
router.post("/logout", logout)
router.post("/verify-email", verifyEmailValidation, validate, verifyEmail)
router.post("/resend-verification", forgotPasswordValidation, validate, resendVerification)
router.post("/forgot-password", forgotPasswordValidation, validate, forgotPassword)
router.post("/reset-password", resetPasswordValidation, validate, resetPassword)
router.get("/me", auth, getCurrentUser)
router.post("/refresh", refreshToken)

export default router
