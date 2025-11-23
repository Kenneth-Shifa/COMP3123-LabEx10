// 1 - STORE: Centralized state container
import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import counterReducer from './slices/counterSlice'

// Configure the Redux store with reducers
export const store = configureStore({
  reducer: {
    auth: authReducer,      // Authentication state
    counter: counterReducer // Counter state for demonstration
  }
})

// Export store for direct access if needed (for subscribe example)
export default store

