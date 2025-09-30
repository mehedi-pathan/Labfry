import type { User } from "@/lib/features/auth/authSlice"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { UserIcon, Shield, Calendar } from "lucide-react"

interface ProfileCardProps {
  user: User
}

export function ProfileCard({ user }: ProfileCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const formatDate = (dateString: string) => {
    // During SSR, return the ISO date string
    if (typeof window === 'undefined') {
      return new Date(dateString).toISOString().split('T')[0]
    }
    
    // Client-side formatting
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <UserIcon className="h-5 w-5" />
          <span>Profile Information</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Avatar and Basic Info */}
        <div className="flex items-center space-x-4">
          <Avatar className="h-20 w-20">
            <AvatarFallback className="bg-primary text-primary-foreground text-xl">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-semibold text-foreground">{user.name}</h2>
            <p className="text-muted-foreground">{user.email}</p>
            <div className="flex items-center space-x-2 mt-2">
              <Badge variant={user.role === "admin" ? "default" : "secondary"} className="capitalize">
                {user.role.replace("_", " ")}
              </Badge>
              <Badge variant={user.isOnline ? "default" : "secondary"}>{user.isOnline ? "Online" : "Offline"}</Badge>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Fast Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Fast Name</label>
            <div className="p-3 bg-muted rounded-lg border-b-2 border-border">
              <p className="text-foreground">{user.name.split(" ")[0] || "john"}</p>
            </div>
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Last Name</label>
            <div className="p-3 bg-muted rounded-lg border-b-2 border-border">
              <p className="text-foreground">{user.name.split(" ").slice(1).join(" ") || "Doe"}</p>
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Email</label>
            <div className="p-3 bg-muted rounded-lg border-b-2 border-border">
              <p className="text-foreground">{user.email}</p>
            </div>
          </div>

          {/* Role */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Role</label>
            <div className="p-3 bg-muted rounded-lg border-b-2 border-border">
              <p className="text-foreground uppercase">{user.role.replace("_", " ")}</p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Member since {formatDate(user.createdAt)}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4 fill-green-500" />
            <span>Account verified</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
