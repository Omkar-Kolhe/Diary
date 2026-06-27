import React from 'react'
import Home from './pages/Home'
import {Routes, Route} from 'react-router-dom'
import CreatePosts from './components/CreatePosts'
import EditPosts from './components/EditPosts'

const App = () => {
  return (
    <div>
    
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/create' element={<CreatePosts />} />
        <Route path='/edit/:id' element={<EditPosts />} />
      </Routes>
    </div>
  )
}

export default App
