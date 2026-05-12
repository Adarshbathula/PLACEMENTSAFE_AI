import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import api from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('placementsafe_token'))
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const bootstrap = async () => {
      if (!token) {
        setLoading(false)
        return
      }
      try {
        const { data } = await api.get('/auth/me')
        setUser(data)
      } catch {
        logout()
      } finally {
        setLoading(false)
      }
    }
    bootstrap()
  }, [token])

  const login = (auth) => {
    localStorage.setItem('placementsafe_token', auth.access_token)
    setToken(auth.access_token)
    setUser(auth.user)
  }

  const logout = () => {
    localStorage.removeItem('placementsafe_token')
    setToken(null)
    setUser(null)
  }

  const value = useMemo(() => ({ token, user, loading, login, logout, setUser }), [token, user, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
