'use client'

import React from 'react'
import { Post } from '@/lib/api'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { FaHeart, FaRegHeart, FaEdit, FaTrash } from 'react-icons/fa'

interface PostCardProps {
    post: Post
    onLike: (postId: number) => void
    onDelete: (postId: number) => void
    onEdit: (post: Post) => void
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike, onDelete, onEdit }) => {
    const { isAuthenticated, user } = useAuth()
    const { darkMode } = useTheme()
    
    const handleLike = () => {
        if (isAuthenticated) {
            onLike(post.id)
        }
    }
    
    const isOwner = user?.id === post.user.id
    
    // Get image URL - use image_url if available, otherwise construct from image path
    const getImageUrl = () => {
        if (post.image_url) {
            return post.image_url
        }
        if (post.image) {
            // Ensure the path starts with /
            const imagePath = post.image.startsWith('/') ? post.image : `/${post.image}`
            return `${process.env.NEXT_PUBLIC_API_BASE_URL}${imagePath}`

        }
        return null
    }
    
    const imageUrl = getImageUrl()
    
    // Format category name
    const formatCategory = (category: string) => {
        if (!category) return 'Other'
        return category.charAt(0).toUpperCase() + category.slice(1)
    }
    
    // Format date
    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }
    
    return (
        <div className={`rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
            {/* Post Image */}
            {imageUrl && (
                <div className="relative h-64 w-full">
                    <img
                        src={imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            // Hide image on error
                            const img = e.target as HTMLImageElement
                            img.style.display = 'none'
                            // Hide parent container too
                            const container = img.parentElement
                            if (container) {
                                container.style.display = 'none'
                            }
                        }}
                    />
                </div>
            )}
            
            {/* Post Content */}
            <div className="p-6">
                {/* Category Badge */}
                <div className="mb-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-800'}`}>
                        {formatCategory(post.category)}
                    </span>
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold mb-3 line-clamp-2">{post.title}</h3>
                
                {/* Author and Date */}
                <div className="flex items-center mb-4">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center mr-2 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                        <span className="font-semibold">
                            {post.user?.username?.charAt(0).toUpperCase() || 'U'}
                        </span>
                    </div>
                    <div>
                        <p className="text-sm font-medium">
                            {post.user?.username || 'Unknown'}
                        </p>
                        <p className="text-xs opacity-75">
                            {formatDate(post.created_at)}
                        </p>
                    </div>
                </div>
                
                {/* Content Preview */}
                <p className="mb-6 line-clamp-3 opacity-90">
                    {post.content}
                </p>
                
                {/* Actions */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                    {/* Like Button */}
                    <button
                        onClick={handleLike}
                        disabled={!isAuthenticated}
                        className={`flex items-center space-x-2 transition-transform ${isAuthenticated ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-not-allowed opacity-50'}`}
                        title={isAuthenticated ? (post.is_liked ? 'Unlike' : 'Like') : 'Login to like'}
                    >
                        {post.is_liked ? (
                            <>
                                <FaHeart className="text-red-500 text-xl" />
                                <span className="font-semibold text-red-500">{post.like_count || 0}</span>
                            </>
                        ) : (
                            <>
                                <FaRegHeart className={`text-xl ${darkMode ? 'text-gray-400 hover:text-red-400' : 'text-gray-500 hover:text-red-500'}`} />
                                <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                    {post.like_count || 0}
                                </span>
                            </>
                        )}
                    </button>
                    
                    {/* Edit/Delete Buttons (Owner only) */}
                    {isOwner && (
                        <div className="flex space-x-3">
                            <button
                                onClick={() => onEdit(post)}
                                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 transition-colors"
                                title="Edit post"
                            >
                                <FaEdit />
                                <span className="text-sm font-medium">Edit</span>
                            </button>
                            <button
                                onClick={() => {
                                    if (window.confirm('Are you sure you want to delete this post?')) {
                                        onDelete(post.id)
                                    }
                                }}
                                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50 transition-colors"
                                title="Delete post"
                            >
                                <FaTrash />
                                <span className="text-sm font-medium">Delete</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default PostCard