'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '@/lib/api/services/auth'
import type { User, LoginRequest, RegisterRequest } from '@/types/api'
import { useRouter } from 'next/navigation'

interface AuthContextType {
    user: User | null
    loading: boolean
    login: (credentials: LoginRequest) => Promise<void>
    register: (data: RegisterRequest) => Promise<void>
    logout: () => void
    isAuthenticated: boolean
    isAdmin: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        // Check if user is logged in on mount
        const checkAuth = async () => {
            const token = localStorage.getItem('access_token')
            if (token) {
                try {
                    const response = await authService.getMe()
                    setUser(response.data)
                } catch (error) {
                    // Token is invalid, clear it
                    localStorage.removeItem('access_token')
                    localStorage.removeItem('user')
                }
            }
            setLoading(false)
        }

        checkAuth()
    }, [])

    const login = async (credentials: LoginRequest) => {
        const response = await authService.login(credentials)
        const { user, tokens } = response.data

        localStorage.setItem('access_token', tokens.access_token)
        localStorage.setItem('user', JSON.stringify(user))
        setUser(user)

        // Redirect based on role
        if (user.role === 'admin') {
            router.push('/admin')
        } else {
            router.push('/dashboard')
        }
    }

    const register = async (data: RegisterRequest) => {
        const response = await authService.register(data)
        const { user, tokens } = response.data

        localStorage.setItem('access_token', tokens.access_token)
        localStorage.setItem('user', JSON.stringify(user))
        setUser(user)

        router.push('/dashboard')
    }

    const logout = () => {
        authService.logout()
        setUser(null)
        router.push('/login')
    }

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
