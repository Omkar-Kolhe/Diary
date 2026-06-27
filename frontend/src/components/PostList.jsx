import React, { useState, useEffect } from 'react';
import { getPosts, deletePost } from "../services/api.js";
import { Link } from 'react-router-dom';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const res = await getPosts();
        setPosts(res.data);
      } catch (err) {
        setError("Failed to load active diary logs. Please try refreshing.");
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to permanently remove this entry?")) return;
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert("Failed to delete the selected item. Please try again.");
    }
  };

  
  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-56 bg-white rounded-2xl ring-1 ring-slate-900/5 p-6 flex flex-col justify-between">
            <div className="animate-pulse">
              <div className="h-6 bg-slate-200 rounded-md w-3/4 mb-4"></div>
              <div className="h-4 bg-slate-100 rounded-md w-full mb-2"></div>
              <div className="h-4 bg-slate-100 rounded-md w-5/6 mb-4"></div>
            </div>
            <div className="animate-pulse flex justify-between items-center mt-auto pt-4">
               <div className="h-6 bg-slate-200 rounded-full w-20"></div>
               <div className="flex gap-2">
                  <div className="h-8 bg-slate-100 rounded-lg w-12"></div>
                  <div className="h-8 bg-slate-100 rounded-lg w-16"></div>
               </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

 
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 bg-white rounded-2xl ring-1 ring-slate-900/5">
        <span className="text-4xl mb-4">⚠️</span>
        <h3 className="text-lg font-semibold text-slate-900 mb-1">Oops! Something went wrong</h3>
        <p className="text-slate-500 text-center">{error}</p>
      </div>
    );
  }

  
  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white rounded-3xl border border-dashed border-slate-300">
        <div className="bg-indigo-50 p-4 rounded-full mb-4">
           <svg className="w-8 h-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
           </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">No entries yet</h3>
        <p className="text-slate-500 max-w-sm mb-6">Your diary is empty. Start capturing your thoughts and musings by creating your very first post.</p>
        <Link to="/create" className="text-indigo-600 font-semibold hover:text-indigo-700 hover:underline">
          Write your first entry &rarr;
        </Link>
      </div>
    );
  }

  
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <div 
          key={post.id} 
          className="group flex flex-col justify-between p-6 bg-white rounded-2xl shadow-sm ring-1 ring-slate-900/5 hover:shadow-xl hover:shadow-indigo-100 hover:ring-indigo-100 hover:-translate-y-1 transition-all duration-300 h-full"
        >
          <div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 mb-2">
              {post.title}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed line-clamp-4 whitespace-pre-line">
              {post.content}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between mt-auto">
            
       
            <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-1.5"></span>
              {post.author.toUpperCase()}
            </div>
         
            <div className="flex items-center gap-1">
              <Link 
                to={`/edit/${post.id}`} 
                className="text-sm font-medium text-slate-400 hover:text-indigo-600 transition-colors px-3 py-1.5 hover:bg-indigo-50 rounded-lg"
              >
                Edit
              </Link>
              <button 
                onClick={() => handleDelete(post.id)} 
                className="text-sm font-medium text-slate-400 hover:text-rose-600 transition-colors px-3 py-1.5 hover:bg-rose-50 rounded-lg cursor-pointer"
              >
                Delete
              </button>
            </div>
            
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostList;