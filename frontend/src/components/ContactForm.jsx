import React, { useState } from 'react'
import API from '../api'
export default function ContactForm(){
  const [data, setData] = useState({ fullName:'', email:'', phone:'', city:'' })
  const [ok, setOk] = useState(false)
  function change(e){
    setData({ ...data, [e.target.name]: e.target.value })
  }
  async function submit(e){
    e.preventDefault()
    await fetch(`${API}/contact`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) })
    setOk(true)
    setData({ fullName:'', email:'', phone:'', city:'' })
  }
  return (
    <form className="box" onSubmit={submit}>
      <h3>Contact Us</h3>
      <input name="fullName" value={data.fullName} onChange={change} placeholder="Full Name" required />
      <input name="email" value={data.email} onChange={change} placeholder="Email" required />
      <input name="phone" value={data.phone} onChange={change} placeholder="Mobile Number" required />
      <input name="city" value={data.city} onChange={change} placeholder="City" required />
      <button className="btn">Submit</button>
      {ok && <div className="msg">Submitted</div>}
    </form>
  )
}
