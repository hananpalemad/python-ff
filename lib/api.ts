import axios from 'axios'

const API_URL = 'http://localhost:8000/api'

export interface Post {
    id: number
    title: string
    content: string
    image: string | null
    image_url: string | null  // Added for full URL
    category: string
    created_at: string
    user: {
        id: number
        username: string
    }
    like_count: number
    is_liked: boolean
}

export interface Comment {
    id: number
    content: string
    created_at: string
    user: {
        id: number
        username: string
    }
}

// Get all posts
export const getPosts = async (): Promise<Post[]> => {
    const response = await axios.get(`${API_URL}/posts/`)
    return response.data
}

// Get single post
export const getPost = async (id: number): Promise<Post> => {
    const response = await axios.get(`${API_URL}/posts/${id}/`)
    return response.data
}

// Create post
export const createPost = async (postData: FormData): Promise<Post> => {
    const response = await axios.post(`${API_URL}/posts/`, postData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    })
    return response.data
}

// Update post
export const updatePost = async (id: number, postData: FormData): Promise<Post> => {
    const response = await axios.put(`${API_URL}/posts/${id}/`, postData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    })
    return response.data
}

// Delete post
export const deletePost = async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/posts/${id}/`)
}

// Like/unlike post
export const toggleLike = async (postId: number): Promise<void> => {
    await axios.post(`${API_URL}/posts/${postId}/like/`)
}

// Get comments for post
export const getComments = async (postId: number): Promise<Comment[]> => {
    const response = await axios.get(`${API_URL}/posts/${postId}/comments/`)
    return response.data
}

// Create comment
export const createComment = async (postId: number, content: string): Promise<Comment> => {
    const response = await axios.post(`${API_URL}/posts/${postId}/comments/`, { content })
    return response.data
}

// Delete comment
export const deleteComment = async (commentId: number): Promise<void> => {
    await axios.delete(`${API_URL}/comments/${commentId}/`)
}

// Get user profile
export const getProfile = async (): Promise<any> => {
    const response = await axios.get(`${API_URL}/profile/`)
    return response.data
}

// Update profile
export const updateProfile = async (profileData: FormData): Promise<any> => {
    const response = await axios.put(`${API_URL}/profile/`, profileData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    })
    return response.data
}