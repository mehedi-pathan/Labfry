"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { getCurrentUser } from "@/lib/features/auth/authSlice"
import Cookies from "js-cookie"

const WithAuth = <P extends object>(WrappedComponent: React.ComponentType<P>) => {
  const Wrapper = (props: P) => {
    const router = useRouter()
    const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth)

    const dispatch = useAppDispatch()

    useEffect(() => {
      const token = Cookies.get('token')
      const auth = localStorage.getItem('auth')

      if (token && auth && !isAuthenticated) {
        // Restore auth state from storage
        const authData = JSON.parse(auth)
        dispatch(getCurrentUser())
      } else if (!token && !isLoading && !isAuthenticated) {
        router.replace('/auth/login')
      }
    }, [isAuthenticated, isLoading, router, dispatch])

    if (isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      )
    }

    if (!isAuthenticated) {
      return null
    }

    return <WrappedComponent {...props} />
  }

  return Wrapper
}

export default WithAuth
