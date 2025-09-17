import { configureStore } from '@reduxjs/toolkit'
import userReducer from './Home.tsx/Hooks/userSlice'

export const store = configureStore({
  reducer: {
    user: userReducer, // 👈 we registered the user slice
  },
})

// Inferred types for TypeScript
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch