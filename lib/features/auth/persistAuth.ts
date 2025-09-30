import { store } from '@/lib/store'
import { setUser } from './authSlice'

export const initializeAuth = () => {
  try {
    if (typeof window !== 'undefined') {
      const persistedAuth = localStorage.getItem('auth')
      if (persistedAuth) {
        const { user, token } = JSON.parse(persistedAuth)
        if (user && token) {
          store.dispatch(setUser({ user, token })) // Pass both user and token
        }
      }
    }
  } catch (error) {
    console.error('Failed to initialize auth:', error)
  }
}