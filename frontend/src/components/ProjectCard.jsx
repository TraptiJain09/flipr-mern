import React from 'react'
export default function ProjectCard({ p }){
  const img = p.image ? `${import.meta.env.VITE_UPLOAD_PATH || 'http://localhost:5000/uploads'}/${p.image}` : ''
  return (
    <div className="card">
      {img && <img src={img} alt="project" />}
      <h3>{p.name}</h3>
      <p>{p.description}</p>
      <button className="btn">Read More</button>
    </div>
  )
}
