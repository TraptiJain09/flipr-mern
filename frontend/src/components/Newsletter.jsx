import React, { useState } from 'react'
import API from '../api'
export default function Newsletter(){
  const [email, setEmail] = useState('')
  const [ok, setOk] = useState(false)
  async function sub(e){
    e.preventDefault()
    await fetch(`${API}/subs`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ email }) })
    setOk(true)
    setEmail('')
  }
  return (
    <form className="box" onSubmit={sub}>
      <h3>Subscribe</h3>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" required />
      <button className="btn">Subscribe</button>
      {ok && <div className="msg">Subscribed</div>}
    </form>
  )
}
