"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Users, MessageCircle } from "lucide-react"
import { useSocket } from "@/lib/socket-context"
import { useAppSelector } from "@/lib/hooks"

interface OnlineUser {
  id: string
  name: string
  email: string
  role: string
  isOnline: boolean
}

interface OnlineUsersCardProps {
  users: OnlineUser[]
}

export function OnlineUsersCard({ users }: OnlineUsersCardProps) {
  const { sendPrivateMessage } = useSocket()
  const { user: currentUser } = useAppSelector((state) => state.auth)

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const handleSendMessage = (userId: string, userName: string) => {
    const message = prompt(`Send a message to ${userName}:`)
    if (message && message.trim()) {
      sendPrivateMessage(userId, message.trim())
    }
  }

  // Filter out current user and sort by online status
  const filteredUsers = users
    .filter((user) => user.id !== currentUser?.id)
    .sort((a, b) => {
      if (a.isOnline && !b.isOnline) return -1
      if (!a.isOnline && b.isOnline) return 1
      return a.name.localeCompare(b.name)
    })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Users className="h-5 w-5" />
          <span>Online Users ({users.filter((u) => u.isOnline).length})</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {filteredUsers.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No other users online at the moment</p>
          </div>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background ${
                        user.isOnline ? "bg-green-500" : "bg-gray-400"
                      }`}
                    />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={user.role === "admin" ? "default" : "secondary"} className="capitalize">
                    {user.role.replace("_", " ")}
                  </Badge>
                  <Badge variant={user.isOnline ? "default" : "secondary"}>
                    {user.isOnline ? "Online" : "Offline"}
                  </Badge>
                  {user.isOnline && (
                    <div className="flex space-x-1">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleSendMessage(user.id, user.name)}
                        className="h-8 w-8 p-0"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
