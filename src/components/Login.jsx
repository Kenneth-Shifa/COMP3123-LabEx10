import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { loginStart, loginSuccess, loginFailure } from '../store/slices/authSlice'
import { login } from '../services/authService'
import './Login.css'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // 4 - DISPATCH: Dispatch an action to update the Redux store
    dispatch(loginStart())
    
    try {
      const response = await login(username, password)
      // 4 - DISPATCH: Dispatch success action with JWT token
      dispatch(loginSuccess(response))
    } catch (error) {
      // 4 - DISPATCH: Dispatch failure action
      dispatch(loginFailure(error.message))
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>React Redux & JWT Demo</h1>
        <h2>Login</h2>
        <p className="demo-info">
          Demo credentials:<br />
          Username: <strong>admin</strong> / Password: <strong>admin123</strong><br />
          Username: <strong>user</strong> / Password: <strong>user123</strong>
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login

