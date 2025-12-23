import Layout from '../components/Layout'
import { viewAllUsers, getAllUsers } from '../utils/auth'
import { useState, useEffect } from 'react'
import { Users, Mail, Key, Calendar, Eye, EyeOff } from 'lucide-react'

/**
 * Admin Page - View All Registered Users
 * ⚠️ For demo purposes only! Never expose passwords in production!
 */
function Admin({ onLogout }) {
  const [users, setUsers] = useState([])
  const [showPasswords, setShowPasswords] = useState({})

  useEffect(() => {
    // Load all users
    const allUsers = getAllUsers()
    setUsers(allUsers)
  }, [])

  const togglePasswordVisibility = (userId) => {
    setShowPasswords(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }))
  }

  return (
    <Layout onLogout={onLogout}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">User Management</h1>
            <p className="text-dark-400">View all registered users (Demo Admin Panel)</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg">
            <Users className="w-5 h-5 text-red-400" />
            <span className="text-red-400 font-medium">{users.length} Users</span>
          </div>
        </div>

        {/* Warning Banner */}
        <div className="card p-4 bg-yellow-500/5 border-yellow-500/20">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-yellow-400 text-xl">⚠️</span>
            </div>
            <div>
              <h3 className="text-yellow-400 font-semibold mb-1">Demo Only - Security Warning</h3>
              <p className="text-dark-300 text-sm">
                This page displays user credentials for demo purposes only. In production:
                <br />• Never store passwords in plain text
                <br />• Never expose user credentials
                <br />• Always hash passwords (use bcrypt)
                <br />• Use proper database systems
              </p>
            </div>
          </div>
        </div>

        {/* Users List */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Registered Users</h2>
          
          {users.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-dark-600 mx-auto mb-4" />
              <p className="text-dark-400 text-lg">No users registered yet</p>
              <p className="text-dark-500 text-sm mt-2">
                Register a new account to see it here
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {users.map((user, index) => (
                <div
                  key={user.id}
                  className="bg-dark-700/30 rounded-xl p-5 hover:bg-dark-700/50 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {user.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{user.fullName}</h3>
                        <p className="text-sm text-dark-400">User ID: {user.id}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs rounded-full">
                      Active
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="flex items-start gap-3 p-3 bg-dark-800 rounded-lg">
                      <Mail className="w-5 h-5 text-primary-400 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-dark-400 mb-1">Email Address</p>
                        <p className="text-white font-medium break-all">{user.email}</p>
                      </div>
                    </div>

                    {/* Password */}
                    <div className="flex items-start gap-3 p-3 bg-dark-800 rounded-lg">
                      <Key className="w-5 h-5 text-red-400 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-dark-400 mb-1">Password (Plain Text)</p>
                        <div className="flex items-center gap-2">
                          <p className="text-white font-medium flex-1 font-mono">
                            {showPasswords[user.id] ? user.password : '••••••••'}
                          </p>
                          <button
                            onClick={() => togglePasswordVisibility(user.id)}
                            className="p-1 hover:bg-dark-700 rounded transition-colors"
                          >
                            {showPasswords[user.id] ? (
                              <EyeOff className="w-4 h-4 text-dark-400" />
                            ) : (
                              <Eye className="w-4 h-4 text-dark-400" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Registration Date */}
                    <div className="flex items-start gap-3 p-3 bg-dark-800 rounded-lg md:col-span-2">
                      <Calendar className="w-5 h-5 text-purple-400 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-dark-400 mb-1">Registration Date</p>
                        <p className="text-white font-medium">
                          {new Date(user.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Storage Info */}
        <div className="card p-5 bg-primary-500/5 border-primary-500/20">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-primary-400 text-xl">ℹ️</span>
            </div>
            <div>
              <h3 className="text-primary-400 font-semibold mb-1">Storage Location</h3>
              <p className="text-dark-300 text-sm">
                User data is currently stored in Browser's LocalStorage (key: "users").
                <br />
                To view in Chrome: F12 → Application → Local Storage → http://localhost:3000
                <br />
                <br />
                <strong>Console Command:</strong> Open browser console and type: 
                <code className="ml-2 px-2 py-1 bg-dark-800 rounded text-primary-400">
                  localStorage.getItem('users')
                </code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Admin
