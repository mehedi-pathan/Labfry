"use client"

import { useAppSelector } from "@/lib/hooks"
import { useSocket } from "@/lib/socket-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Activity, Wifi, WifiOff, Users, MessageCircle } from "lucide-react"

export function OnlineStatusToggle() {
  const { currentUserOnline, isConnected, onlineUsers } = useAppSelector((state) => state.presence)
  const { toggleOnlineStatus } = useSocket()

  const onlineCount = onlineUsers.filter((u) => u.isOnline).length

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Activity className="h-5 w-5" />
          <span>Online Presence</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status Toggle */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-medium text-foreground">Online Status</p>
            <p className="text-sm text-muted-foreground">
              Toggle your online presence to let others know when you're available
            </p>
          </div>
          <Switch checked={currentUserOnline} onCheckedChange={toggleOnlineStatus} disabled={!isConnected} />
        </div>

        {/* Connection Status */}
        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center space-x-2">
            {isConnected ? <Wifi className="h-4 w-4 text-green-600" /> : <WifiOff className="h-4 w-4 text-red-600" />}
            <span className="text-sm font-medium">Connection: {isConnected ? "Connected" : "Disconnected"}</span>
          </div>
          <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`} />
        </div>

        {/* Online Users Count */}
        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium">Users Online: {onlineCount}</span>
          </div>
          <div className="flex items-center space-x-1">
            {Array.from({ length: Math.min(onlineCount, 5) }).map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-green-500" />
            ))}
            {onlineCount > 5 && <span className="text-xs text-muted-foreground ml-1">+{onlineCount - 5}</span>}
          </div>
        </div>

        {/* Status Information */}
        <div className="text-xs text-muted-foreground space-y-1">
          <p>• Your online status is shared with other users in real-time</p>
          <p>• You must be connected to toggle your status</p>
          <p>• Status changes are automatically saved and broadcasted</p>
          <p>• Other users will see when you come online or go offline</p>
        </div>

        {/* Action Button */}
        <Button
          onClick={toggleOnlineStatus}
          disabled={!isConnected}
          variant={currentUserOnline ? "destructive" : "default"}
          className="w-full"
          size="lg"
        >
          <Activity className="h-4 w-4 mr-2" />
          {currentUserOnline ? "Go Offline" : "Go Online"}
        </Button>

        {/* Quick Actions */}
        {isConnected && currentUserOnline && (
          <div className="pt-4 border-t border-border">
            <p className="text-sm font-medium mb-3">Quick Actions</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                <MessageCircle className="h-3 w-3 mr-1" />
                Messages
              </Button>
              <Button variant="outline" size="sm" className="text-xs bg-transparent">
                <Users className="h-3 w-3 mr-1" />
                View All
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
