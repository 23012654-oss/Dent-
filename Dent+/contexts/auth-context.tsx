"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type UserRole = "admin" | "employee" | "medico" | null

interface User {
  username: string
  role: UserRole
  name: string
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => boolean
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const MOCK_USERS = [
  { username: "adm", password: "123456", role: "admin" as UserRole, name: "Administrador" },
  { username: "funcionario", password: "123456", role: "employee" as UserRole, name: "Funcionário" },
  { username: "medico", password: "123456", role: "medico" as UserRole, name: "Dr. Carlos Silva" },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = (username: string, password: string): boolean => {
    const foundUser = MOCK_USERS.find(
      (u) => u.username === username && u.password === password
    )
    if (foundUser) {
      setUser({
        username: foundUser.username,
        role: foundUser.role,
        name: foundUser.name,
      })
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
