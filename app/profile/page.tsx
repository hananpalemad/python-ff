'use client'

import { useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { FaUser, FaCalendar, FaEdit, FaSignOutAlt, FaPlus, FaCog } from 'react-icons/fa'

export default function ProfilePage() {
    const { user, isAuthenticated, logout } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login')
        }
    }, [isAuthenticated, router])

    if (!isAuthenticated) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-center">
                    <div className="mb-6 inline-block rounded-full bg-gray-200 p-6 dark:bg-gray-700">
                        <FaUser className="h-16 w-16 text-gray-500 dark:text-gray-400" />
                    </div>
                    <h2 className="mb-3 text-2xl font-bold text-gray-800 dark:text-gray-200">
                        Please Login First
                    </h2>
                    <p className="mb-6 text-gray-600 dark:text-gray-400">
                        You need to be logged in to view your profile
                    </p>
                    <button
                        onClick={() => router.push('/login')}
                        className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700"
                    >
                        Go to Login
                    </button>
                </div>
            </div>
        )
    }

    const handleLogout = () => {
        logout()
        router.push('/')
    }

    const handleCreatePost = () => {
        router.push('/')
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="mx-auto max-w-6xl px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        My Profile
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Manage your account and view your activity
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Left Column - Profile Card */}
                    <div className="lg:col-span-2">
                        <div className="overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-gray-800">
                            {/* Profile Header */}
                            <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 p-8">
                                <div className="flex items-center space-x-6">
                                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-4xl font-bold text-blue-600 dark:border-gray-800 dark:bg-blue-900 dark:text-blue-300">
                                        {user?.username?.charAt(0).toUpperCase() || 'U'}
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-bold text-white">
                                            {user?.username || 'User'}
                                        </h2>
                                        <p className="text-blue-100">Student Creator</p>
                                    </div>
                                </div>
                            </div>

                            {/* Profile Details */}
                            <div className="p-8">
                                <h3 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
                                    Account Information
                                </h3>

                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-700">
                                            <div className="mb-2 flex items-center">
                                                <FaUser className="mr-3 text-gray-500 dark:text-gray-400" />
                                                <h4 className="font-medium text-gray-700 dark:text-gray-300">
                                                    Username
                                                </h4>
                                            </div>
                                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                                {user?.username || 'N/A'}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-700">
                                            <div className="mb-2 flex items-center">
                                                <FaCalendar className="mr-3 text-gray-500 dark:text-gray-400" />
                                                <h4 className="font-medium text-gray-700 dark:text-gray-300">
                                                    Member Since
                                                </h4>
                                            </div>
                                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                                Today
                                            </p>
                                        </div>
                                    </div>

                                    <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-700">
                                        <h4 className="mb-4 font-medium text-gray-700 dark:text-gray-300">
                                            User ID
                                        </h4>
                                        <code className="rounded-lg bg-gray-100 px-4 py-2 font-mono text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                                            {user?.id || 'N/A'}
                                        </code>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Stats & Actions */}
                    <div className="space-y-8">
                        {/* Statistics */}
                        <div className="rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
                            <h3 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
                                Your Statistics
                            </h3>

                            <div className="space-y-4">
                                <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-900/20">
                                    <h4 className="mb-1 text-sm font-medium text-blue-800 dark:text-blue-300">
                                        Posts Created
                                    </h4>
                                    <p className="text-3xl font-bold text-blue-900 dark:text-blue-200">0</p>
                                </div>

                                <div className="rounded-xl bg-green-50 p-4 dark:bg-green-900/20">
                                    <h4 className="mb-1 text-sm font-medium text-green-800 dark:text-green-300">
                                        Likes Received
                                    </h4>
                                    <p className="text-3xl font-bold text-green-900 dark:text-green-200">0</p>
                                </div>

                                <div className="rounded-xl bg-purple-50 p-4 dark:bg-purple-900/20">
                                    <h4 className="mb-1 text-sm font-medium text-purple-800 dark:text-purple-300">
                                        Comments Made
                                    </h4>
                                    <p className="text-3xl font-bold text-purple-900 dark:text-purple-200">0</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
                            <h3 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
                                Quick Actions
                            </h3>

                            <div className="space-y-3">
                                <button
                                    onClick={handleCreatePost}
                                    className="flex w-full items-center justify-center space-x-3 rounded-xl bg-blue-600 px-6 py-4 text-white transition-colors hover:bg-blue-700"
                                >
                                    <FaPlus />
                                    <span className="font-medium">Create New Post</span>
                                </button>

                                <button className="flex w-full items-center justify-center space-x-3 rounded-xl border border-gray-300 px-6 py-4 text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
                                    <FaCog />
                                    <span className="font-medium">Settings</span>
                                </button>

                                <button
                                    onClick={handleLogout}
                                    className="flex w-full items-center justify-center space-x-3 rounded-xl border border-red-300 px-6 py-4 text-red-600 transition-colors hover:bg-red-50 dark:border-red-600 dark:text-red-400 dark:hover:bg-red-900/20"
                                >
                                    <FaSignOutAlt />
                                    <span className="font-medium">Logout</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}