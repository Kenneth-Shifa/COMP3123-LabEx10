import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../store/slices/authSlice'
import './Dashboard.css'

const Dashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, token } = useSelector((state) => state.auth)

  const handleLogout = () => {
    // 4 - DISPATCH: Dispatch logout action
    dispatch(logout())
    navigate('/login')
  }

  // Decode JWT token to show payload (for demonstration)
  const decodeToken = (token) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[0] || token))
      return payload
    } catch {
      return null
    }
  }

  const tokenPayload = token ? decodeToken(token) : null

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <h1>Dashboard</h1>
        <div className="nav-buttons">
          <button onClick={() => navigate('/redux-demo')} className="nav-button">
            Redux Demo
          </button>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="info-card">
          <h2>Welcome, {user?.username}!</h2>
          <p>You are successfully authenticated using JWT.</p>
        </div>

        <div className="info-card">
          <h3>User Information</h3>
          <div className="info-item">
            <strong>ID:</strong> {user?.id}
          </div>
          <div className="info-item">
            <strong>Username:</strong> {user?.username}
          </div>
          <div className="info-item">
            <strong>Email:</strong> {user?.email}
          </div>
          <div className="info-item">
            <strong>Role:</strong> {user?.role}
          </div>
        </div>

        <div className="info-card">
          <h3>JWT Token Information</h3>
          <div className="token-display">
            <div className="info-item">
              <strong>Token (first 50 chars):</strong>
              <code>{token?.substring(0, 50)}...</code>
            </div>
            {tokenPayload && (
              <div className="token-payload">
                <strong>Token Payload:</strong>
                <pre>{JSON.stringify(tokenPayload, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>

        <div className="info-card">
          <h3>Redux State</h3>
          <p>This page demonstrates how Redux state is accessed using <code>useSelector</code> hook.</p>
          <p>The authentication state is managed in the Redux store and persists across page navigation.</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

