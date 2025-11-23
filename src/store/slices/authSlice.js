// Redux Toolkit slice for authentication with JWT
import { createSlice } from '@reduxjs/toolkit'

// 0 - STATE: Initial state definition
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null
}

// 2 - REDUCER: Function that specifies how state updates in response to actions
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // 3 - ACTION: loginStart action creator
    loginStart: (state) => {
      state.loading = true
      state.error = null
    },
    // 3 - ACTION: loginSuccess action creator
    loginSuccess: (state, action) => {
      state.loading = false
      state.isAuthenticated = true
      state.user = action.payload.user
      state.token = action.payload.token
      state.error = null
      // Store JWT token in localStorage
      localStorage.setItem('jwt_token', action.payload.token)
    },
    // 3 - ACTION: loginFailure action creator
    loginFailure: (state, action) => {
      state.loading = false
      state.isAuthenticated = false
      state.user = null
      state.token = null
      state.error = action.payload
    },
    // 3 - ACTION: logout action creator
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
      state.token = null
      state.error = null
      localStorage.removeItem('jwt_token')
    },
    // 3 - ACTION: restoreSession action creator (for JWT token restoration)
    restoreSession: (state, action) => {
      if (action.payload.token) {
        state.token = action.payload.token
        state.user = action.payload.user
        state.isAuthenticated = true
      }
    }
  }
})

// Export action creators
export const { loginStart, loginSuccess, loginFailure, logout, restoreSession } = authSlice.actions

// Export reducer
export default authSlice.reducer

