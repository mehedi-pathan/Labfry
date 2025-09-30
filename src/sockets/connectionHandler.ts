import type { Server, Socket } from "socket.io"
import User from "../models/User"

interface ConnectedUser {
  id: string
  name: string
  email: string
  role: string
  isOnline: boolean
  socketId: string
}

// Store connected users in memory (in production, use Redis)
const connectedUsers = new Map<string, ConnectedUser>()

export const handleConnection = (io: Server, socket: Socket) => {
  console.log(`User connected: ${socket.user.name} (${socket.userId})`)

  // Add user to connected users
  const userInfo: ConnectedUser = {
    id: socket.userId,
    name: socket.user.name,
    email: socket.user.email,
    role: socket.user.role,
    isOnline: true,
    socketId: socket.id,
  }

  connectedUsers.set(socket.userId, userInfo)

  // Update user's online status in database
  updateUserOnlineStatus(socket.userId, true)

  // Send current online users to the newly connected user
  socket.emit("onlineUsers", Array.from(connectedUsers.values()))

  // Broadcast to all other users that this user joined
  socket.broadcast.emit("userJoined", userInfo)

  // Handle status toggle
  socket.on("toggleStatus", async (data: { userId: string; isOnline: boolean }) => {
    try {
      const { userId, isOnline } = data

      // Verify the user is toggling their own status
      if (userId !== socket.userId) {
        socket.emit("error", { message: "Unauthorized status change" })
        return
      }

      // Update in memory
      const user = connectedUsers.get(userId)
      if (user) {
        user.isOnline = isOnline
        connectedUsers.set(userId, user)
      }

      // Update in database
      await updateUserOnlineStatus(userId, isOnline)

      // Broadcast status change to all users
      io.emit("userStatusChanged", {
        userId,
        isOnline,
        name: socket.user.name,
      })

      console.log(`User ${socket.user.name} is now ${isOnline ? "online" : "offline"}`)
    } catch (error) {
      console.error("Error toggling user status:", error)
      socket.emit("error", { message: "Failed to update status" })
    }
  })

  // Handle getting online users
  socket.on("getOnlineUsers", () => {
    socket.emit("onlineUsers", Array.from(connectedUsers.values()))
  })

  // Handle private messages (future feature)
  socket.on("privateMessage", (data: { to: string; message: string }) => {
    const targetUser = Array.from(connectedUsers.values()).find((user) => user.id === data.to)
    if (targetUser) {
      io.to(targetUser.socketId).emit("privateMessage", {
        from: socket.userId,
        fromName: socket.user.name,
        message: data.message,
        timestamp: new Date(),
      })
    }
  })

  // Handle typing indicators (future feature)
  socket.on("typing", (data: { to: string; isTyping: boolean }) => {
    const targetUser = Array.from(connectedUsers.values()).find((user) => user.id === data.to)
    if (targetUser) {
      io.to(targetUser.socketId).emit("userTyping", {
        from: socket.userId,
        fromName: socket.user.name,
        isTyping: data.isTyping,
      })
    }
  })

  // Handle user disconnect
  socket.on("disconnect", async () => {
    console.log(`User disconnected: ${socket.user.name} (${socket.userId})`)

    // Remove from connected users
    connectedUsers.delete(socket.userId)

    // Update database status to offline
    await updateUserOnlineStatus(socket.userId, false)

    // Broadcast to all users that this user left
    socket.broadcast.emit("userLeft", socket.userId)

    // Send updated online users list
    io.emit("onlineUsers", Array.from(connectedUsers.values()))
  })

  // Handle connection errors
  socket.on("error", (error) => {
    console.error(`Socket error for user ${socket.user.name}:`, error)
  })
}

// Helper function to update user online status in database
const updateUserOnlineStatus = async (userId: string, isOnline: boolean) => {
  try {
    await User.findByIdAndUpdate(userId, { isOnline }, { new: true })
  } catch (error) {
    console.error("Error updating user online status:", error)
  }
}

// Get all connected users (for API endpoint)
export const getConnectedUsers = (): ConnectedUser[] => {
  return Array.from(connectedUsers.values())
}

// Force disconnect a user (admin function)
export const forceDisconnectUser = (io: Server, userId: string) => {
  const user = connectedUsers.get(userId)
  if (user) {
    io.to(user.socketId).emit("forceDisconnect", { message: "You have been disconnected by an administrator" })
    io.sockets.sockets.get(user.socketId)?.disconnect(true)
  }
}

// Broadcast admin message to all users
export const broadcastAdminMessage = (io: Server, message: string) => {
  io.emit("adminMessage", {
    message,
    timestamp: new Date(),
  })
}
