import React from 'react'
export default function ClientCard({ c }){
  const img = c.image ? `${import.meta.env.VITE_UPLOAD_PATH || 'http://localhost:5000/uploads'}/${c.image}` : ''
  return (
    <div className="card">
      {img && <img src={img} alt="client" />}
      <h3>{c.name}</h3>
      <h4>{c.designation}</h4>
      <p>{c.description}</p>
    </div>
  )
}
