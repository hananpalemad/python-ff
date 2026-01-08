'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import axios from 'axios'

interface User {
    id: number
    username: string
}

interface AuthContextType {
    user: User | null
    token: string | null
    login: (username: string, password: string) => Promise<void>
    register: (username: string, password: string) => Promise<void>
    logout: () => void
    isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

interface AuthProviderProps {
    children: ReactNode
}

const API_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api`


export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null)
    const [token, setToken] = useState<string | null>(null)
    
    useEffect(() => {
        // Check for saved token and user in localStorage
        const savedToken = localStorage.getItem('token')
        const savedUser = localStorage.getItem('user')
        
        if (savedToken && savedUser) {
            setToken(savedToken)
            setUser(JSON.parse(savedUser))
            
            // Set default axios header
            axios.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`
        }
    }, [])
    
    const login = async (username: string, password: string) => {
        try {
            const response = await axios.post(`${API_URL}/login/`, {
                username,
                password
            })
            
            const { access, user: userData } = response.data
            
            // Save to state
            setToken(access)
            setUser(userData)
            
            // Save to localStorage
            localStorage.setItem('token', access)
            localStorage.setItem('user', JSON.stringify(userData))
            
            // Set default axios header
            axios.defaults.headers.common['Authorization'] = `Bearer ${access}`
            
        } catch (error) {
            console.error('Login failed:', error)
            throw error
        }
    }
    
    const register = async (username: string, password: string) => {
        try {
            const response = await axios.post(`${API_URL}/register/`, {
                username,
                password
            })
            
            const { access, user: userData } = response.data
            
            // Save to state
            setToken(access)
            setUser(userData)
            
            // Save to localStorage
            localStorage.setItem('token', access)
            localStorage.setItem('user', JSON.stringify(userData))
            
            // Set default axios header
            axios.defaults.headers.common['Authorization'] = `Bearer ${access}`
            
        } catch (error) {
            console.error('Registration failed:', error)
            throw error
        }
    }
    
    const logout = () => {
        // Clear state
        setToken(null)
        setUser(null)
        
        // Clear localStorage
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        
        // Clear axios header
        delete axios.defaults.headers.common['Authorization']
    }
    
    const value = {
        user,
        token,
        login,
        register,
        logout,
        isAuthenticated: !!user
    }
    
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}