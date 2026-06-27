import React from 'react';
import PostList from '../components/PostList.jsx';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased selection:bg-indigo-100 selection:text-indigo-900">
      
    
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 transition-all">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group cursor-pointer">
            <span className="text-4xl transition-transform group-hover:scale-110 duration-300">🖋️</span>
            <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-red-500 bg-clip-text text-transparent">
              Daily Diary
            </h1>
          </Link>
          
          <Link 
            to="/create" 
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-full shadow-sm shadow-indigo-600/20 hover:shadow-md hover:shadow-indigo-600/40 transition-all duration-300 cursor-pointer active:scale-95"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2.5} 
              stroke="currentColor" 
              className="w-4 h-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Create Post
          </Link>
        </div>
      </header>

     
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Your Diary
          </h2>
        </div>

        <div className="pt-2">
          <PostList />
        </div>
      </main>
    </div>
  );
};

export default Home;