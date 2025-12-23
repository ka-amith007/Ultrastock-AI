/**
 * Authentication Utility
 * Simple local storage-based authentication (for demo purposes)
 */

// Get all users from localStorage
export const getAllUsers = () => {
  const users = localStorage.getItem('users')
  return users ? JSON.parse(users) : []
}

// Save user to localStorage
export const registerUser = (email, password, fullName) => {
  const users = getAllUsers()
  
  // Check if user already exists
  const existingUser = users.find(u => u.email === email)
  if (existingUser) {
    throw new Error('User already exists')
  }
  
  // Create new user
  const newUser = {
    id: Date.now(),
    email,
    password, // In production, this should be hashed!
    fullName,
    createdAt: new Date().toISOString()
  }
  
  users.push(newUser)
  localStorage.setItem('users', JSON.stringify(users))
  
  return newUser
}

// Login user
export const loginUser = (email, password) => {
  const users = getAllUsers()
  
  // Find user with matching credentials
  const user = users.find(u => u.email === email && u.password === password)
  
  if (!user) {
    // DEMO MODE: If no users exist, auto-register and login
    if (users.length === 0 && email && password) {
      const newUser = registerUser(email, password, email.split('@')[0])
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('currentUser', JSON.stringify({
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.fullName
      }))
      return newUser
    }
    throw new Error('Invalid email or password')
  }
  
  // Save logged in user info
  localStorage.setItem('isAuthenticated', 'true')
  localStorage.setItem('currentUser', JSON.stringify({
    id: user.id,
    email: user.email,
    fullName: user.fullName
  }))
  
  return user
}

// Get current logged in user
export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser')
  return user ? JSON.parse(user) : null
}

// Logout user
export const logoutUser = () => {
  localStorage.removeItem('isAuthenticated')
  localStorage.removeItem('currentUser')
}

// Check if user is authenticated
export const isAuthenticated = () => {
  return localStorage.getItem('isAuthenticated') === 'true'
}

// ⚠️ WARNING: This is for demo purposes only!
// In production, you should:
// 1. Hash passwords (use bcrypt)
// 2. Store data in a real database (MongoDB, PostgreSQL, etc.)
// 3. Use JWT tokens for authentication
// 4. Implement proper security measures
// 5. Never store passwords in plain text!

// Admin function to view all users (for debugging)
export const viewAllUsers = () => {
  const users = getAllUsers()
  console.log('=== Registered Users ===')
  users.forEach(user => {
    console.log(`ID: ${user.id}`)
    console.log(`Name: ${user.fullName}`)
    console.log(`Email: ${user.email}`)
    console.log(`Password: ${user.password}`) // Only for demo!
    console.log(`Created: ${user.createdAt}`)
    console.log('---')
  })
  return users
}
