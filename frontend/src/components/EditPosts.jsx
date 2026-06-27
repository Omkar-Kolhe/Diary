import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPost, updatePost } from '../services/api.js'

const EditPosts = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [post, setPost] = useState({ title: "", content: "", author: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const res = await getPost(id);
        setPost(res.data);
      } catch (err) {
        setError("Failed to fetch post details. Make sure the record exists.");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleChange = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!post.title || !post.content || !post.author) {
      setError("All fields are required!");
      return;
    }

    try {
      setError(null);
      setUpdating(true);
      
      
      await updatePost(id, post);
      

      navigate('/');
    } catch (err) {
      setError("Failed to update post. Please check your backend connection.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="text-center py-10 font-medium text-gray-600">Loading entry details...</div>;

  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gray-50 px-4 py-8">
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white p-8 rounded-xl shadow-md border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Modify Diary Entry</h2>
        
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
            placeholder="Update Post Title"
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-600 mb-2">Content</label>
          <textarea 
            name="content"
            value={post.content}
            placeholder="Modify your thoughts..."
            onChange={handleChange}
            rows="6"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-vertical"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-600 mb-2">Author</label>
          <input 
            type="text"
            name="author"
            value={post.author}
            placeholder="Update Author Name"
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <button 
            type="button" 
            onClick={() => navigate('/')} 
            className="w-1/2 px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 active:bg-gray-100 font-medium transition-colors cursor-pointer"
            disabled={updating}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="w-1/2 px-4 py-2.5 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-50"
            disabled={updating}
          >
            {updating ? "Updating..." : "Update Entry"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditPosts;