import dotenv from "dotenv"
// Load env before any other imports
dotenv.config()

import express from "express"
import { createServer } from "http"
import { Server } from "socket.io"
import mongoose from "mongoose"
import cors from "cors"
import helmet from "helmet"
import cookieParser from "cookie-parser"
import rateLimit from "express-rate-limit"

// Import routes
import authRoutes from "./routes/auth"
import userRoutes from "./routes/users"
import presenceRoutes from "./routes/presence"
import healthRoutes from "./routes/health"

// Import middleware
import { errorHandler } from "./middleware/errorHandler"
import { socketAuth } from "./middleware/socketAuth"

// Import socket handlers
import { handleConnection } from "./sockets/connectionHandler"

// Create Express app
const app = express()
// Create HTTP server
const server = createServer(app)
// Create Socket.IO server
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
})

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later.",
})

// Middleware
app.use(helmet())
app.use(limiter)
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
)
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser(process.env.COOKIE_SECRET))

// API Routes
app.use("/api", healthRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/presence", presenceRoutes)

// Socket.IO middleware
io.use(socketAuth)

// Socket.IO connection handling
io.on("connection", (socket) => {
  handleConnection(io, socket)
})

// Error handling middleware
app.use(errorHandler)

// Catch-all 404 handler for APIs only
app.all(/.*/, (req, res) => {
  res.status(404).json({ message: "API route not found" })
})

// Database connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/labfry"
    )
    console.log(`MongoDB Connected: ${conn.connection.host}`)
  } catch (error) {
    console.error("Database connection error:", error)
    process.exit(1)
  }
}

// Start server
const PORT = process.env.PORT || 5001

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
    console.log(`Environment: ${process.env.NODE_ENV}`)
  })
})

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down gracefully")
  server.close(() => {
    mongoose.connection.close()
    process.exit(0)
  })
})

export { io }
