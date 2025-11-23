import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { increment, decrement, incrementByAmount, reset } from '../store/slices/counterSlice'
import { logout } from '../store/slices/authSlice'
import store from '../store/store'
import './ReduxDemo.css'

const ReduxDemo = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  // 0 - STATE: Accessing state from Redux store using useSelector
  const counter = useSelector((state) => state.counter.value)
  const history = useSelector((state) => state.counter.history)
  const auth = useSelector((state) => state.auth)

  // 5 - SUBSCRIBE: Demonstrating direct store subscription
  useEffect(() => {
    // Subscribe to store changes
    const unsubscribe = store.subscribe(() => {
      const currentState = store.getState()
      console.log('Store state changed:', currentState)
    })

    // Cleanup subscription on unmount
    return () => {
      unsubscribe()
    }
  }, [])

  const handleIncrement = () => {
    // 4 - DISPATCH: Dispatching an action
    dispatch(increment())
  }

  const handleDecrement = () => {
    // 4 - DISPATCH: Dispatching an action
    dispatch(decrement())
  }

  const handleIncrementByAmount = (amount) => {
    // 4 - DISPATCH: Dispatching an action with payload
    dispatch(incrementByAmount(amount))
  }

  const handleReset = () => {
    // 4 - DISPATCH: Dispatching an action
    dispatch(reset())
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <div className="redux-demo-container">
      <nav className="navbar">
        <h1>Redux Concepts Demonstration</h1>
        <div className="nav-buttons">
          <button onClick={() => navigate('/dashboard')} className="nav-button">
            Dashboard
          </button>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </nav>

      <div className="demo-content">
        <div className="concept-section">
          <h2>Redux Core Concepts</h2>
          
          <div className="concept-card">
            <h3>0 - State</h3>
            <p>The current state of the counter: <strong className="state-value">{counter}</strong></p>
            <p className="explanation">
              State is the single source of truth in Redux. It's accessed using the <code>useSelector</code> hook.
            </p>
          </div>

          <div className="concept-card">
            <h3>1 - Store</h3>
            <p>The Redux store is configured in <code>src/store/store.js</code></p>
            <p className="explanation">
              The store holds the entire application state tree. It's created using <code>configureStore</code> from Redux Toolkit.
            </p>
            <div className="code-block">
              <pre>{`const store = configureStore({
  reducer: {
    auth: authReducer,
    counter: counterReducer
  }
})`}</pre>
            </div>
          </div>

          <div className="concept-card">
            <h3>2 - Reducer</h3>
            <p>Reducers specify how state updates in response to actions.</p>
            <p className="explanation">
              Reducers are pure functions that take the current state and an action, then return a new state.
              They're defined in <code>src/store/slices/counterSlice.js</code>
            </p>
          </div>

          <div className="concept-card">
            <h3>3 - Action</h3>
            <p>Actions are plain JavaScript objects that describe what happened.</p>
            <p className="explanation">
              Action creators are functions that return action objects. Examples: <code>increment()</code>, <code>decrement()</code>, <code>incrementByAmount(5)</code>
            </p>
          </div>

          <div className="concept-card">
            <h3>4 - Dispatch</h3>
            <p>Dispatch sends actions to the store to update state.</p>
            <p className="explanation">
              The <code>useDispatch</code> hook provides the dispatch function. When you call <code>dispatch(action)</code>, 
              Redux runs the reducer with the current state and the action.
            </p>
          </div>

          <div className="concept-card">
            <h3>5 - Subscribe</h3>
            <p>Subscribe allows you to listen to store changes.</p>
            <p className="explanation">
              The <code>store.subscribe()</code> method lets you register callbacks that are called whenever the store state changes.
              Check the browser console to see subscription logs!
            </p>
          </div>
        </div>

        <div className="interactive-section">
          <h2>Interactive Counter Demo</h2>
          
          <div className="counter-display">
            <div className="counter-value">
              <span className="label">Current Value:</span>
              <span className="value">{counter}</span>
            </div>
          </div>

          <div className="button-group">
            <button onClick={handleDecrement} className="action-button decrement">
              Decrement (-1)
            </button>
            <button onClick={handleIncrement} className="action-button increment">
              Increment (+1)
            </button>
          </div>

          <div className="button-group">
            <button onClick={() => handleIncrementByAmount(5)} className="action-button">
              +5
            </button>
            <button onClick={() => handleIncrementByAmount(10)} className="action-button">
              +10
            </button>
            <button onClick={() => handleIncrementByAmount(-5)} className="action-button">
              -5
            </button>
          </div>

          <button onClick={handleReset} className="reset-button">
            Reset Counter
          </button>

          <div className="history-section">
            <h3>Action History</h3>
            <p className="explanation">This shows all dispatched actions and their timestamps:</p>
            <div className="history-list">
              {history.length === 0 ? (
                <p className="no-history">No actions yet. Start interacting with the counter!</p>
              ) : (
                history.slice().reverse().map((item, index) => (
                  <div key={index} className="history-item">
                    <span className="history-type">{item.type}</span>
                    {item.amount && <span className="history-amount">Amount: {item.amount}</span>}
                    <span className="history-time">
                      {new Date(item.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="state-display">
            <h3>Current Redux State</h3>
            <div className="code-block">
              <pre>{JSON.stringify({
                counter: {
                  value: counter,
                  historyCount: history.length
                },
                auth: {
                  isAuthenticated: auth.isAuthenticated,
                  username: auth.user?.username
                }
              }, null, 2)}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReduxDemo

