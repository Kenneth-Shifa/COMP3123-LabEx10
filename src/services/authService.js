// JWT Authentication Service
// This simulates a backend authentication service

// In a real application, this would make API calls to your backend
// For demonstration, we'll simulate JWT token generation and validation

// Simulated user database
const users = [
  { id: 1, username: 'admin', password: 'admin123', email: 'admin@example.com', role: 'admin' },
  { id: 2, username: 'user', password: 'user123', email: 'user@example.com', role: 'user' }
]

// Simulate JWT token generation (in production, this would be done by the backend)
export const generateToken = (user) => {
  // In a real app, the backend would generate the JWT
  // For demo purposes, we'll create a simple token structure
  const payload = {
    userId: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    iat: Math.floor(Date.now() / 1000), // Issued at
    exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24) // Expires in 24 hours
  }
  
  // In production, this would be signed with a secret key
  // For demo, we'll use a base64 encoded JSON string
  const token = btoa(JSON.stringify(payload))
  return token
}

// Simulate JWT token validation
export const validateToken = (token) => {
  try {
    const payload = JSON.parse(atob(token))
    const now = Math.floor(Date.now() / 1000)
    
    // Check if token is expired
    if (payload.exp < now) {
      return null
    }
    
    return payload
  } catch (error) {
    return null
  }
}

// Login function
export const login = async (username, password) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Find user
  const user = users.find(u => u.username === username && u.password === password)
  
  if (!user) {
    throw new Error('Invalid username or password')
  }
  
  // Generate JWT token
  const token = generateToken(user)
  
  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    },
    token
  }
}

// Get user from token
export const getUserFromToken = (token) => {
  const payload = validateToken(token)
  if (!payload) {
    return null
  }
  
  const user = users.find(u => u.id === payload.userId)
  return user ? {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role
  } : null
}

