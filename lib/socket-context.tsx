"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { io, type Socket } from "socket.io-client"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "./store"
import {
  setConnected,
  setOnlineUsers,
  addOnlineUser,
  removeOnlineUser,
  updateUserStatus,
  setCurrentUserOnline,
} from "./features/presence/presenceSlice"
import toast from "react-hot-toast"
import Cookies from "js-cookie"

interface SocketContextType {
  socket: Socket | null
  toggleOnlineStatus: () => void
  sendPrivateMessage: (to: string, message: string) => void
  startTyping: (to: string) => void
  stopTyping: (to: string) => void
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  toggleOnlineStatus: () => {},
  sendPrivateMessage: () => {},
  startTyping: () => {},
  stopTyping: () => {},
})

export const useSocket = () => {
  const context = useContext(SocketContext)
  if (!context) {
    throw new Error("useSocket must be used within a SocketProvider")
  }
  return context
}

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null)
  const dispatch = useDispatch()
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth)
  const { currentUserOnline } = useSelector((state: RootState) => state.presence)

  useEffect(() => {
    if (isAuthenticated && user) {
      const token = Cookies.get("token")

      const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000", {
        auth: {
          token,
          userId: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        transports: ["websocket", "polling"],
        timeout: 20000,
        forceNew: true,
      })

      let reconnectAttempts = 0;
      const maxReconnectAttempts = 5;
      const baseDelay = 1000; // Start with 1 second delay

      // Connection events
      newSocket.on("connect", () => {
        console.log("[Socket] Connected:", newSocket.id);
        dispatch(setConnected(true));
        reconnectAttempts = 0; // Reset reconnect attempts on successful connection
        
        if (reconnectAttempts > 0) {
          toast.success("Reconnected to real-time updates");
        } else {
          toast.success("Connected to real-time updates");
        }
      });

      newSocket.on("disconnect", (reason) => {
        console.log("[Socket] Disconnected:", reason);
        dispatch(setConnected(false));

        if (reason === "io server disconnect") {
          // Server initiated disconnect, don't attempt to reconnect
          toast.error("Disconnected by server");
          newSocket.disconnect();
        } else if (reason === "transport close" || reason === "ping timeout") {
          // Connection lost, attempt to reconnect with exponential backoff
          const attemptReconnect = () => {
            if (reconnectAttempts < maxReconnectAttempts) {
              reconnectAttempts++;
              const delay = Math.min(1000 * Math.pow(2, reconnectAttempts), 10000); // Cap at 10 seconds
              
              toast.error(`Connection lost. Reconnecting in ${delay/1000} seconds...`);
              
              setTimeout(() => {
                if (!newSocket.connected) {
                  newSocket.connect();
                }
              }, delay);
            } else {
              toast.error("Failed to reconnect after multiple attempts. Please refresh the page.");
            }
          };
          
          attemptReconnect();
        }
      });

      newSocket.on("connect_error", (error) => {
        console.error("[Socket] Connection error:", error);
        dispatch(setConnected(false));
        
        if (error.message.includes("auth")) {
          toast.error("Authentication failed. Please log in again.");
          // Clear auth state and redirect to login
          Cookies.remove("token");
          if (typeof window !== 'undefined') {
            localStorage.removeItem('auth');
            window.location.href = '/auth/login';
          }
        } else {
          toast.error("Failed to connect to real-time updates");
        }
      });

      // Presence events
      newSocket.on("onlineUsers", (users) => {
        console.log("[DMP] Online users updated:", users)
        dispatch(setOnlineUsers(users))

        // Set current user's online status
        const currentUser = users.find((u: any) => u.id === user.id)
        if (currentUser) {
          dispatch(setCurrentUserOnline(currentUser.isOnline))
        }
      })

      newSocket.on("userJoined", (user) => {
        console.log("[DMP] User joined:", user)
        dispatch(addOnlineUser(user))
        toast.success(`${user.name} came online`, {
          duration: 3000,
          icon: "🟢",
        })
      })

      newSocket.on("userLeft", (userId) => {
        console.log("[DMP] User left:", userId)
        dispatch(removeOnlineUser(userId))
      })

      newSocket.on("userStatusChanged", ({ userId, isOnline, name }) => {
        console.log("[DMP] User status changed:", { userId, isOnline, name })
        dispatch(updateUserStatus({ userId, isOnline }))

        // Update current user's status if it's them
        if (userId === user.id) {
          dispatch(setCurrentUserOnline(isOnline))
        }

        toast.success(`${name} is now ${isOnline ? "online" : "offline"}`, {
          duration: 3000,
          icon: isOnline ? "🟢" : "🔴",
        })
      })

      // Message events
      newSocket.on("privateMessage", ({ from, fromName, message, timestamp }) => {
        console.log("[DMP] Private message received:", { from, fromName, message })
        toast.success(`Message from ${fromName}: ${message}`, {
          duration: 5000,
        })
      })

      newSocket.on("userTyping", ({ from, fromName, isTyping }) => {
        console.log("[DMP] User typing:", { from, fromName, isTyping })
        // Handle typing indicators in UI
      })

      // Admin events
      newSocket.on("adminMessage", ({ message, timestamp }) => {
        console.log("[DMP] Admin message:", message)
        toast.success(`Admin: ${message}`, {
          duration: 8000,
          icon: "📢",
        })
      })

      newSocket.on("forceDisconnect", ({ message }) => {
        console.log("[DMP] Force disconnect:", message)
        toast.error(message, {
          duration: 10000,
        })
      })

      // Error events
      newSocket.on("error", ({ message }) => {
        console.error("[DMP] Socket error:", message)
        toast.error(message)
      })

      setSocket(newSocket)

      return () => {
        console.log("[DMP] Cleaning up socket connection")
        newSocket.close()
        dispatch(setConnected(false))
      }
    }
  }, [isAuthenticated, user, dispatch])

  const toggleOnlineStatus = () => {
    if (socket && user) {
      const newStatus = !currentUserOnline
      console.log("[DMP] Toggling status to:", newStatus)
      socket.emit("toggleStatus", { userId: user.id, isOnline: newStatus })
    } else {
      toast.error("Not connected to server")
    }
  }

  const sendPrivateMessage = (to: string, message: string) => {
    if (socket) {
      socket.emit("privateMessage", { to, message })
      console.log("[DMP] Sent private message to:", to)
    }
  }

  const startTyping = (to: string) => {
    if (socket) {
      socket.emit("typing", { to, isTyping: true })
    }
  }

  const stopTyping = (to: string) => {
    if (socket) {
      socket.emit("typing", { to, isTyping: false })
    }
  }

  return (
    <SocketContext.Provider
      value={{
        socket,
        toggleOnlineStatus,
        sendPrivateMessage,
        startTyping,
        stopTyping,
      }}
    >
      {children}
    </SocketContext.Provider>
  )
}
