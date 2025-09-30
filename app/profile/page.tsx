"use client"

import { useAppSelector } from "@/lib/hooks"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { ProfileCard } from "@/components/profile/profile-card"
import { OnlineStatusToggle } from "@/components/profile/online-status-toggle"

function ProfilePage() {
  const { user } = useAppSelector((state) => state.auth)

  if (!user) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold text-foreground">Personal Information</h1>
          <p className="text-muted-foreground">Manage your account details and preferences</p>
        </div>

        {/* Profile Card */}
        <ProfileCard user={user} />

        {/* Online Status Toggle */}
        <OnlineStatusToggle />
      </div>
    </DashboardLayout>
  )
}

export default ProfilePage
