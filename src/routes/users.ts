import express from "express"
import { getUsers, updateUserRole, deleteUser } from "../controllers/userController"
import { auth } from "../middleware/auth"
import { adminOnly } from "../middleware/adminOnly"

const router = express.Router()

// All routes require authentication
router.use(auth)

// Get all users (admin only)
router.get("/", adminOnly, getUsers)

// Update user role (admin only)
router.patch("/:id/role", adminOnly, updateUserRole)

// Delete user (admin only)
router.delete("/:id", adminOnly, deleteUser)

export default router
