import jwt from "jsonwebtoken"
import User from "../models/User"

export const socketAuth = async (socket: any, next: any) => {
  try {
    const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.replace("Bearer ", "")

    if (!token) {
      return next(new Error("Authentication error: No token provided"))
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string }
    const user = await User.findById(decoded.userId)

    if (!user) {
      return next(new Error("Authentication error: User not found"))
    }

    socket.userId = user._id.toString()
    socket.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    }

    next()
  } catch (error) {
    console.error("Socket auth error:", error)
    next(new Error("Authentication error: Invalid token"))
  }
}
