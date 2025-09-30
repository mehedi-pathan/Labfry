import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./features/auth/authSlice"
import presenceReducer from "./features/presence/presenceSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    presence: presenceReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
