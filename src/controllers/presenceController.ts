import type { Request, Response } from "express"
import { getConnectedUsers, forceDisconnectUser, broadcastAdminMessage } from "../sockets/connectionHandler"
import { io } from "../server"

export const getOnlineUsers = async (req: Request, res: Response) => {
  try {
    const onlineUsers = getConnectedUsers()
    res.json({
      users: onlineUsers,
      count: onlineUsers.length,
    })
  } catch (error: any) {
    console.error("Get online users error:", error)
    res.status(500).json({ message: "Server error getting online users" })
  }
}

export const broadcastMessage = async (req: Request, res: Response) => {
  try {
    const { message } = req.body

    if (!message) {
      return res.status(400).json({ message: "Message is required" })
    }

    broadcastAdminMessage(io, message)

    res.json({ message: "Message broadcasted successfully" })
  } catch (error: any) {
    console.error("Broadcast message error:", error)
    res.status(500).json({ message: "Server error broadcasting message" })
  }
}

export const disconnectUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params

    // Prevent admin from disconnecting themselves
    if (userId === req.user?.userId) {
      return res.status(400).json({ message: "Cannot disconnect yourself" })
    }

    forceDisconnectUser(io, userId)

    res.json({ message: "User disconnected successfully" })
  } catch (error: any) {
    console.error("Disconnect user error:", error)
    res.status(500).json({ message: "Server error disconnecting user" })
  }
}
