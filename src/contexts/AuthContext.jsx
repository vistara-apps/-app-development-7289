import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate auth check
    const checkAuth = () => {
      const userData = localStorage.getItem('clipspark_user')
      if (userData) {
        setUser(JSON.parse(userData))
      }
      setLoading(false)
    }

    checkAuth()
  }, [])

  const login = async (twitchUsername) => {
    // Simulate Twitch OAuth
    const userData = {
      user_id: Math.random().toString(36).substr(2, 9),
      twitch_username: twitchUsername,
      created_at: new Date().toISOString(),
      subscription_tier: 'basic'
    }
    
    localStorage.setItem('clipspark_user', JSON.stringify(userData))
    setUser(userData)
    return userData
  }

  const logout = () => {
    localStorage.removeItem('clipspark_user')
    setUser(null)
  }

  const value = {
    user,
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}