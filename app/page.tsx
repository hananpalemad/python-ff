'use client'

import { useState, useEffect } from 'react'
import PostCard from '@/components/PostCard'
import CreatePostModal from '@/components/CreatePostModal'
import { getPosts, createPost, updatePost, deletePost, toggleLike, Post } from '@/lib/api'
import { useAuth } from '@/context/AuthContext'
import { FaPlus } from 'react-icons/fa'

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const data = await getPosts()
      setPosts(data)
    } catch (error) {
      console.error('Error fetching posts:', error)
    }
  }

  const handleCreatePost = async (formData: FormData) => {
    try {
      await createPost(formData)
      fetchPosts()
    } catch (error) {
      console.error('Error creating post:', error)
    }
  }

  const handleUpdatePost = async (formData: FormData) => {
    if (!editingPost) return
    try {
      await updatePost(editingPost.id, formData)
      fetchPosts()
      setEditingPost(null)
    } catch (error) {
      console.error('Error updating post:', error)
    }
  }

  const handleDeletePost = async (postId: number) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost(postId)
        fetchPosts()
      } catch (error) {
        console.error('Error deleting post:', error)
      }
    }
  }

  const handleLike = async (postId: number) => {
    try {
      await toggleLike(postId)
      fetchPosts()
    } catch (error) {
      console.error('Error toggling like:', error)
    }
  }

  const handleEdit = (post: Post) => {
    setEditingPost(post)
    setIsModalOpen(true)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Campus Creatives</h1>
          <p className="text-gray-600 dark:text-gray-400">Share your thoughts and art</p>
        </div>
        
        {isAuthenticated && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            <FaPlus />
            <span>Create Post</span>
          </button>
        )}
      </div>

      {/* Posts Grid */}
      {posts.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-xl text-gray-600 dark:text-gray-400">No posts yet. Be the first to share!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
              onDelete={handleDeletePost}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {/* Create/Edit Post Modal */}
      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingPost(null)
        }}
        onSubmit={editingPost ? handleUpdatePost : handleCreatePost}
        postToEdit={editingPost}
      />
    </div>
  )
}