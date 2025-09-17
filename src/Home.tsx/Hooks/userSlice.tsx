import { createSlice, type PayloadAction,  } from '@reduxjs/toolkit'
import type { User } from '../Types/type'
import type { RootState } from '../../store'

// Define the user type


// Slice state type = array of users
const initialState: User[] = []

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.push(action.payload)
    }
  },
})

export const { addUser } = userSlice.actions

// Selector example
export const selectUsers = (state: RootState) => state.user

export default userSlice.reducer
