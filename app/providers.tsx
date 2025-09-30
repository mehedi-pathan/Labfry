"use client"

import React from "react"

import { Provider } from "react-redux"
import { store } from "@/lib/store"
import { SocketProvider } from "@/lib/socket-context"

export function Providers({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    import('@/lib/features/auth/persistAuth').then(({ initializeAuth }) => {
      initializeAuth()
    })
  }, [])

  return (
    <Provider store={store}>
      <SocketProvider>{children}</SocketProvider>
    </Provider>
  )
}
