import * as React from "react"
import type { User } from "@/lib/features/auth/authSlice"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface WelcomeCardProps {
  user: User
  isConnected: boolean
}

export function WelcomeCard({ user, isConnected }: WelcomeCardProps) {
  const [greeting, setGreeting] = React.useState("Welcome")

  React.useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting("Good morning")
    else if (hour < 18) setGreeting("Good afternoon")
    else setGreeting("Good evening")
  }, [])

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {greeting}, {user?.name || "User"}!
            </h1>
            <p className="text-muted-foreground mt-1">Welcome back to your dashboard</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant={user.role === "admin" ? "default" : "secondary"} className="capitalize">
              {user.role.replace("_", " ")}
            </Badge>
            <Badge variant={isConnected ? "default" : "destructive"}>{isConnected ? "Online" : "Offline"}</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
