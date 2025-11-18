import React, { useEffect, useState } from 'react'
import API from '../api'
import ProjectCard from '../components/ProjectCard'
import ClientCard from '../components/ClientCard'
import ContactForm from '../components/ContactForm'
import Newsletter from '../components/Newsletter'
export default function Landing(){
  const [projects, setProjects] = useState([])
  const [clients, setClients] = useState([])
  useEffect(()=>{
    fetch(`${API}/projects`).then(r=>r.json()).then(setProjects)
    fetch(`${API}/clients`).then(r=>r.json()).then(setClients)
  },[])
  return (
    <main className="container">
      <section className="hero">
        <h1>Our Work</h1>
        <p>Projects and happy clients</p>
      </section>
      <section>
        <h2>Our Projects</h2>
        <div className="grid">
          {projects.map(p=> <ProjectCard key={p._id} p={p} />)}
        </div>
      </section>
      <section>
        <h2>Happy Clients</h2>
        <div className="grid">
          {clients.map(c=> <ClientCard key={c._id} c={c} />)}
        </div>
      </section>
      <section className="forms">
        <ContactForm />
        <Newsletter />
      </section>
    </main>
  )
}
