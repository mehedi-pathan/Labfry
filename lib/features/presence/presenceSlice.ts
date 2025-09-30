import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface OnlineUser {
  id: string
  name: string
  email: string
  role: string
  isOnline: boolean
}

interface PresenceState {
  onlineUsers: OnlineUser[]
  isConnected: boolean
  currentUserOnline: boolean
}

const initialState: PresenceState = {
  onlineUsers: [],
  isConnected: false,
  currentUserOnline: false,
}

const presenceSlice = createSlice({
  name: "presence",
  initialState,
  reducers: {
    setConnected: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload
    },
    setCurrentUserOnline: (state, action: PayloadAction<boolean>) => {
      state.currentUserOnline = action.payload
    },
    setOnlineUsers: (state, action: PayloadAction<OnlineUser[]>) => {
      state.onlineUsers = action.payload
    },
    addOnlineUser: (state, action: PayloadAction<OnlineUser>) => {
      const existingUser = state.onlineUsers.find((user) => user.id === action.payload.id)
      if (!existingUser) {
        state.onlineUsers.push(action.payload)
      }
    },
    removeOnlineUser: (state, action: PayloadAction<string>) => {
      state.onlineUsers = state.onlineUsers.filter((user) => user.id !== action.payload)
    },
    updateUserStatus: (state, action: PayloadAction<{ userId: string; isOnline: boolean }>) => {
      const user = state.onlineUsers.find((user) => user.id === action.payload.userId)
      if (user) {
        user.isOnline = action.payload.isOnline
      }
    },
  },
})

export const { setConnected, setCurrentUserOnline, setOnlineUsers, addOnlineUser, removeOnlineUser, updateUserStatus } =
  presenceSlice.actions

export default presenceSlice.reducer
