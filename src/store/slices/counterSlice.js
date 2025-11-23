// Redux Toolkit slice for counter demonstration
import { createSlice } from '@reduxjs/toolkit'

// 0 - STATE: Initial state for counter
const initialState = {
  value: 0,
  history: []
}

// 2 - REDUCER: Counter reducer
const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    // 3 - ACTION: increment action creator
    increment: (state) => {
      state.value += 1
      state.history.push({ type: 'INCREMENT', timestamp: new Date().toISOString() })
    },
    // 3 - ACTION: decrement action creator
    decrement: (state) => {
      state.value -= 1
      state.history.push({ type: 'DECREMENT', timestamp: new Date().toISOString() })
    },
    // 3 - ACTION: incrementByAmount action creator
    incrementByAmount: (state, action) => {
      state.value += action.payload
      state.history.push({ 
        type: 'INCREMENT_BY_AMOUNT', 
        amount: action.payload,
        timestamp: new Date().toISOString() 
      })
    },
    // 3 - ACTION: reset action creator
    reset: (state) => {
      state.value = 0
      state.history = []
    }
  }
})

// Export action creators
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions

// Export reducer
export default counterSlice.reducer

