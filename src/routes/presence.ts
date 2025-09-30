import express from "express"
import { getOnlineUsers, broadcastMessage, disconnectUser } from "../controllers/presenceController"
import { auth } from "../middleware/auth"
import { adminOnly } from "../middleware/adminOnly"

const router = express.Router()

// All routes require authentication
router.use(auth)

// Get online users
router.get("/online", getOnlineUsers)

// Admin only routes
router.post("/broadcast", adminOnly, broadcastMessage)
router.post("/disconnect/:userId", adminOnly, disconnectUser)

export default router
