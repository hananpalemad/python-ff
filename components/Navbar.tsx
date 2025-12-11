'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { FaSun, FaMoon, FaUser, FaSignOutAlt, FaSignInAlt, FaUserPlus, FaHome } from 'react-icons/fa'

const Navbar: React.FC = () => {
    const { user, logout, isAuthenticated } = useAuth()
    const { darkMode, toggleDarkMode } = useTheme()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    
    const handleLogout = () => {
        logout()
        setIsMenuOpen(false)
    }
    
    return (
        <nav className={`sticky top-0 z-50 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} shadow-lg`}>
            <div className="container mx-auto px-4 py-3">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 text-xl font-bold">
                        <FaHome className="text-blue-500" />
                        <span>Campus Creatives</span>
                    </Link>
                    
                    {/* Right side items */}
                    <div className="flex items-center space-x-4">
                        {/* Dark Mode Toggle */}
                        <button
                            onClick={toggleDarkMode}
                            className={`p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}
                            aria-label="Toggle dark mode"
                        >
                            {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-gray-700" />}
                        </button>
                        
                        {/* User Menu */}
                        {isAuthenticated ? (
                            <div className="relative">
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
                                >
                                    <FaUser />
                                    <span>{user?.username}</span>
                                </button>
                                
                                {isMenuOpen && (
                                    <div className={`absolute right-0 mt-2 w-48 rounded-md shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} ring-1 ring-black ring-opacity-5`}>
                                        <div className="py-1">
                                            <Link
                                                href="/profile"
                                                className={`block px-4 py-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                                                onClick={() => setIsMenuOpen(false)}
                                            >
                                                Profile
                                            </Link>
                                            <button
                                                onClick={handleLogout}
                                                className={`block w-full text-left px-4 py-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                                            >
                                                <FaSignOutAlt className="inline mr-2" />
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex space-x-2">
                                <Link
                                    href="/login"
                                    className="flex items-center space-x-1 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
                                >
                                    <FaSignInAlt />
                                    <span>Login</span>
                                </Link>
                                <Link
                                    href="/register"
                                    className="flex items-center space-x-1 px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600"
                                >
                                    <FaUserPlus />
                                    <span>Register</span>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar