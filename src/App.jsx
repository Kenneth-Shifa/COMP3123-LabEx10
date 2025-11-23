import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { restoreSession } from './store/slices/authSlice'
import { getUserFromToken } from './services/authService'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import ReduxDemo from './components/ReduxDemo'
import './App.css'

function App() {
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector((state) => state.auth)

  // Restore JWT session on app load
  useEffect(() => {
    const token = localStorage.getItem('jwt_token')
    if (token) {
      const user = getUserFromToken(token)
      if (user) {
        dispatch(restoreSession({ token, user }))
      } else {
        localStorage.removeItem('jwt_token')
      }
    }
  }, [dispatch])

  return (
    <div className="App">
      <Routes>
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} 
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/redux-demo"
          element={
            <ProtectedRoute>
              <ReduxDemo />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
      </Routes>
    </div>
  )
}

export default App

