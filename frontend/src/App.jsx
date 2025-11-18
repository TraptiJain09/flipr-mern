import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Landing from './pages/Landing'
import Admin from './pages/Admin'
export default function App(){
  return (
    <div>
      <header className="top">
        <div className="wrap">
          <Link to="/">Home</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Landing/>} />
        <Route path="/admin" element={<Admin/>} />
      </Routes>
    </div>
  )
}
