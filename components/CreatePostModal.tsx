'use client'

import React, { useState } from 'react'
import { useTheme } from '@/context/ThemeContext'

interface CreatePostModalProps {
    isOpen: boolean
    onClose: () => void
    onSubmit: (postData: FormData) => void
    postToEdit?: any
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ isOpen, onClose, onSubmit, postToEdit }) => {
    const { darkMode } = useTheme()
    const [title, setTitle] = useState(postToEdit?.title || '')
    const [content, setContent] = useState(postToEdit?.content || '')
    const [category, setCategory] = useState(postToEdit?.category || 'writing')
    const [image, setImage] = useState<File | null>(null)
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        const formData = new FormData()
        formData.append('title', title)
        formData.append('content', content)
        formData.append('category', category)
        if (image) {
            formData.append('image', image)
        } else if (postToEdit?.image && !image) {
            // Keep existing image if editing and no new image selected
            formData.append('image', '')
        }
        
        onSubmit(formData)
        resetForm()
    }
    
    const resetForm = () => {
        setTitle('')
        setContent('')
        setCategory('writing')
        setImage(null)
        onClose()
    }
    
    if (!isOpen) return null
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className={`rounded-lg p-6 w-full max-w-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <h2 className="text-xl font-bold mb-4">
                    {postToEdit ? 'Edit Post' : 'Create New Post'}
                </h2>
                
                <form onSubmit={handleSubmit}>
                    {/* Title */}
                    <div className="mb-4">
                        <label className="block mb-2">Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className={`w-full p-2 rounded border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'}`}
                            required
                        />
                    </div>
                    
                    {/* Content */}
                    <div className="mb-4">
                        <label className="block mb-2">Content</label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className={`w-full p-2 rounded border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'}`}
                            rows={4}
                            required
                        />
                    </div>
                    
                    {/* Category */}
                    <div className="mb-4">
                        <label className="block mb-2">Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className={`w-full p-2 rounded border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'}`}
                        >
                            <option value="writing">Writing</option>
                            <option value="art">Art</option>
                            <option value="photography">Photography</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    
                    {/* Image Upload */}
                    <div className="mb-6">
                        <label className="block mb-2">Image (Optional)</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files?.[0] || null)}
                            className={`w-full p-2 rounded border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'}`}
                        />
                    </div>
                    
                    {/* Buttons */}
                    <div className="flex justify-end space-x-2">
                        <button
                            type="button"
                            onClick={resetForm}
                            className={`px-4 py-2 rounded ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
                        >
                            {postToEdit ? 'Update' : 'Create'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default CreatePostModal