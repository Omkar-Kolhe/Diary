import React, { useState } from 'react'
import { createPost } from '../services/api'
import { useNavigate } from 'react-router-dom'

const CreatePosts = () => {
  const navigate = useNavigate();
  const [post, setPost] = useState({ title: "", content: "", author: "" });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!post.title || !post.content || !post.author) {
      setError("All fields are required!");
      return;
    }

    try {
      setError(null);
      setSubmitting(true);
      await createPost(post);
      navigate('/'); 
    } catch (err) {
      setError("Failed to create post. Please check if your backend is running.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gray-50 px-4 py-8">
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white p-8 rounded-xl shadow-md border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create New Diary Entry</h2>
        
        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 px-4 py-3 rounded-lg mb-4 text-sm font-medium">
            {error}
          </div>
        )}
        
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-600 mb-2">Title</label>
          <input 
            type="text"
            name="title"
            value={post.title}
            placeholder="Enter Post Title"
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-600 mb-2">Content</label>
          <textarea 
            name="content"
            value={post.content}
            placeholder="Write your thoughts here..."
            onChange={handleChange}
            rows="6"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-vertical"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-600 mb-2">Author</label>
          <input 
            type="text"
            name="author"
            value={post.author}
            placeholder="Enter Your Name"
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <button 
            type="button" 
            onClick={() => navigate('/')} 
            className="w-1/2 px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 active:bg-gray-100 font-medium transition-colors cursor-pointer"
            disabled={submitting}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="w-1/2 px-4 py-2.5 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={submitting}
          >
            {submitting ? "Saving..." : "Save Entry"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreatePosts;