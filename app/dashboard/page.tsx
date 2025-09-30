"use client"

import { useEffect, useState } from "react"
import { useAppSelector } from "@/lib/hooks"
import { useSocket } from "@/lib/socket-context"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { OnlineUsersCard } from "@/components/dashboard/online-users-card"
import { WelcomeCard } from "@/components/dashboard/welcome-card"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Users, UserCheck, Shield } from "lucide-react"
import WithAuth from "@/lib/WithAuth"
import ErrorBoundary from "@/components/ui/error-boundary"

const LoadingDashboard = () => (
  <DashboardLayout>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {Array(4).fill(0).map((_, i) => (
        <div key={i} className="h-32 bg-muted animate-pulse rounded-lg"></div>
      ))}
    </div>
  </DashboardLayout>
)

const DashboardPage = () => {
  const { user, isLoading } = useAppSelector((state) => state.auth)
  const { onlineUsers, isConnected } = useAppSelector((state) => state.presence)
  const { socket } = useSocket()

  const [retryCount, setRetryCount] = useState(0)
  const maxRetries = 3

  useEffect(() => {
    let retryTimeout: NodeJS.Timeout

    const initializeConnection = () => {
      if (socket && user) {
        try {
          socket.emit('getOnlineUsers')
          socket.emit('updateStatus', { isOnline: true })
          setRetryCount(0) // Reset retry count on success
        } catch (error) {
          console.error('Failed to initialize dashboard:', error)
          if (retryCount < maxRetries) {
            retryTimeout = setTimeout(() => {
              setRetryCount((prev: number) => prev + 1)
              initializeConnection()
            }, Math.min(1000 * Math.pow(2, retryCount), 5000)) // Exponential backoff with 5s max
          }
        }
      }
    }

    initializeConnection()

    return () => {
      clearTimeout(retryTimeout)
      if (socket) {
        socket.emit('updateStatus', { isOnline: false })
      }
    }
  }, [socket, user, retryCount])

  // Show loading state while user data is being fetched
  if (isLoading || !user) {
    return <LoadingDashboard />
  }

  // Calculate stats with error handling
  const totalUsers = onlineUsers?.length ?? 0
  const onlineCount = onlineUsers?.filter((u) => u.isOnline)?.length ?? 0
  const adminCount = onlineUsers?.filter((u) => u.role === "admin")?.length ?? 0

  return (
    <ErrorBoundary
      fallback={
        <DashboardLayout>
          <div className="p-4 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4">Unable to load dashboard data</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90"
            >
              Retry
            </button>
          </div>
        </DashboardLayout>
      }
    >
      <DashboardLayout>
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <WelcomeCard user={user} isConnected={isConnected} />
            <StatsCard 
              title="Total Users" 
              value={totalUsers} 
              icon={Users}
              color="blue"
            />
            <StatsCard 
              title="Online Users" 
              value={onlineCount} 
              icon={UserCheck}
              color="green"
            />
            <StatsCard 
              title="Admins" 
              value={adminCount} 
              icon={Shield}
              color="purple"
            />
          </div>
          
          {Array.isArray(onlineUsers) ? (
            <div className="mt-6">
              <OnlineUsersCard users={onlineUsers} />
            </div>
          ) : (
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-muted-foreground">No user data available</p>
            </div>
          )}
        </div>
      </DashboardLayout>
    </ErrorBoundary>
  )
}

// Wrap with WithAuth HOC for authentication protection
export default WithAuth(DashboardPage)
