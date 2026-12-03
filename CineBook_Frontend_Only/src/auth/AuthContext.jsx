import { createContext, useContext, useState } from 'react'

const USERS_KEY = 'cinebookUsers'
const SESSION_KEY = 'cinebookSession'

const AuthContext = createContext(null)

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('')
}

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJSON(SESSION_KEY, null))

  function startSession(account) {
    const session = { name: account.name, email: account.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
  }

  async function register({ name, email, password }) {
    const users = readJSON(USERS_KEY, [])
    const cleanEmail = email.trim().toLowerCase()
    if (users.some(u => u.email === cleanEmail)) {
      throw new Error('An account with this email already exists. Try logging in.')
    }
    const account = { name: name.trim(), email: cleanEmail, passwordHash: await hashPassword(password) }
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, account]))
    startSession(account)
  }

  async function login({ email, password }) {
    const users = readJSON(USERS_KEY, [])
    const cleanEmail = email.trim().toLowerCase()
    const account = users.find(u => u.email === cleanEmail)
    if (!account || account.passwordHash !== await hashPassword(password)) {
      throw new Error('Incorrect email or password.')
    }
    startSession(account)
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}