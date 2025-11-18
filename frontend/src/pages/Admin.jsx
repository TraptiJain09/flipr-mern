import React, { useEffect, useState } from 'react'
import API from '../api'
export default function Admin(){
  const [projects, setProjects] = useState([])
  const [clients, setClients] = useState([])
  const [contacts, setContacts] = useState([])
  const [subs, setSubs] = useState([])
  const [pform, setPform] = useState({ name:'', description:'', image: null })
  const [cform, setCform] = useState({ name:'', designation:'', description:'', image: null })
  useEffect(()=>{
    refresh()
  },[])
  function refresh(){
    fetch(`${API}/projects`).then(r=>r.json()).then(setProjects)
    fetch(`${API}/clients`).then(r=>r.json()).then(setClients)
    fetch(`${API}/contact`).then(r=>r.json()).then(setContacts)
    fetch(`${API}/subs`).then(r=>r.json()).then(setSubs)
  }
  async function submitProject(e){
    e.preventDefault()
    const fd = new FormData()
    fd.append('name', pform.name)
    fd.append('description', pform.description)
    if (pform.image) fd.append('image', pform.image)
    await fetch(`${API}/projects`, { method:'POST', body:fd })
    setPform({ name:'', description:'', image: null })
    refresh()
  }
  async function submitClient(e){
    e.preventDefault()
    const fd = new FormData()
    fd.append('name', cform.name)
    fd.append('designation', cform.designation)
    fd.append('description', cform.description)
    if (cform.image) fd.append('image', cform.image)
    await fetch(`${API}/clients`, { method:'POST', body:fd })
    setCform({ name:'', designation:'', description:'', image: null })
    refresh()
  }
  async function remove(type, id){
    await fetch(`${API}/${type}/${id}`, { method:'DELETE' })
    refresh()
  }
  return (
    <main className="container admin">
      <section className="forms">
        <form className="box" onSubmit={submitProject}>
          <h3>Add Project</h3>
          <input value={pform.name} onChange={e=>setPform({...pform,name:e.target.value})} placeholder="Name" required />
          <textarea value={pform.description} onChange={e=>setPform({...pform,description:e.target.value})} placeholder="Description" required />
          <input type="file" onChange={e=>setPform({...pform,image:e.target.files[0]})} />
          <button className="btn">Add Project</button>
        </form>
        <form className="box" onSubmit={submitClient}>
          <h3>Add Client</h3>
          <input value={cform.name} onChange={e=>setCform({...cform,name:e.target.value})} placeholder="Name" required />
          <input value={cform.designation} onChange={e=>setCform({...cform,designation:e.target.value})} placeholder="Designation" required />
          <textarea value={cform.description} onChange={e=>setCform({...cform,description:e.target.value})} placeholder="Description" required />
          <input type="file" onChange={e=>setCform({...cform,image:e.target.files[0]})} />
          <button className="btn">Add Client</button>
        </form>
      </section>

      <section>
        <h3>Projects</h3>
        <div className="list">
          {projects.map(p => (
            <div key={p._id} className="row">
              <div>{p.name}</div>
              <div><button onClick={()=>remove('projects', p._id)} className="btn small">Delete</button></div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Clients</h3>
        <div className="list">
          {clients.map(c => (
            <div key={c._id} className="row">
              <div>{c.name} - {c.designation}</div>
              <div><button onClick={()=>remove('clients', c._id)} className="btn small">Delete</button></div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Contact Responses</h3>
        <div className="list">
          {contacts.map(ct => (
            <div key={ct._id} className="row">
              <div>{ct.fullName} | {ct.email} | {ct.phone} | {ct.city}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Subscribed Emails</h3>
        <div className="list">
          {subs.map(s => (
            <div key={s._id} className="row">{s.email}</div>
          ))}
        </div>
      </section>
    </main>
  )
}
