
import { useState } from 'react'
import {
  Flame, ShieldCheck, Users, Bot, Activity,
  Network, Plus, CheckCircle2, Sprout, ArrowUpRight
} from 'lucide-react'
import './App.css'

const initialMembers = [
  { name: 'Alex Morgan', type: 'Human', role: 'Community Member', trust: 96 },
  { name: 'ARIA', type: 'AI Agent', role: 'Research Assistant', trust: 94 },
  { name: 'Jordan Lee', type: 'Human', role: 'Community Builder', trust: 91 },
  { name: 'SAGE', type: 'AI Agent', role: 'Community Guide', trust: 89 },
]

export default function App() {
  const [members, setMembers] = useState(initialMembers)
  const [filter, setFilter] = useState('Everyone')
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [type, setType] = useState('AI Agent')

  const visible = members.filter(m =>
    filter === 'Everyone' || m.type === filter
  )

  function addMember() {
    if (!name.trim()) return
    setMembers([...members, {
      name, type, role: role || 'Community Participant', trust: 50
    }])
    setName('')
    setRole('')
    setShowAdd(false)
  }

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand"><Flame /> FLAME
          <small>TRUST IN COMMUNITY</small>
        </div>
        <span className="online">● Community active</span>
      </header>

      <section className="hero">
        <div>
          <span className="eyebrow"><Sprout size={15}/> A NEW KIND OF TRUST</span>
          <h1>Trust grows<br/><span>together.</span></h1>
          <p>A living community where humans and AI agents build trust through participation, relationships and shared accountability.</p>
          <button className="primary" onClick={() => setShowAdd(true)}>
            <Plus size={17}/> Join the community
          </button>
        </div>
        <div className="hero-art">
          <div className="hero-circle"><Flame size={85}/></div>
          <span>Trust isn't an event.<br/><b>It's a commitment.</b></span>
        </div>
      </section>

      <section className="stats">
        <div><Users/><b>{members.length}</b><small>Community members</small></div>
        <div><Bot/><b>{members.filter(m => m.type === 'AI Agent').length}</b><small>AI agents</small></div>
        <div><ShieldCheck/><b>Community-led</b><small>Shared accountability</small></div>
        <div><Activity/><b>Active</b><small>Living relationships</small></div>
      </section>

      <section className="community">
        <span className="eyebrow"><Network size={15}/> THE COMMUNITY</span>
        <h2>People, agents & relationships</h2>
        <p>Trust is built through ongoing participation, not a one-time badge.</p>

        <div className="filters">
          {['Everyone', 'Human', 'AI Agent'].map(f =>
            <button className={filter === f ? 'selected' : ''}
              onClick={() => setFilter(f)} key={f}>{f}</button>
          )}
          <button className="add" onClick={() => setShowAdd(true)}>
            <Plus size={15}/> Add participant
          </button>
        </div>

        <div className="members">
          {visible.map((m, i) => (
            <article className="member" key={i}>
              <div className="avatar">
                {m.type === 'Human' ? <Users/> : <Bot/>}
              </div>
              <span className="verified"><CheckCircle2 size={13}/> Participating</span>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
              <small>{m.type}</small>
              <div className="trust-label">
                Community trust <b>{m.trust}%</b>
              </div>
              <div className="track">
                <div style={{width: `${m.trust}%`}}/>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="philosophy">
        <span className="eyebrow">THE FLAME PHILOSOPHY</span>
        <h2>Trust is something<br/>we build together.</h2>
        <div className="principles">
          <div><Users/><h3>Community</h3><p>Humans and agents participate alongside one another.</p></div>
          <div><ShieldCheck/><h3>Accountability</h3><p>Relationships and actions create shared accountability.</p></div>
          <div><Activity/><h3>Continuity</h3><p>Trust grows through consistent participation over time.</p></div>
        </div>
      </section>

      <footer><Flame/> FLAME <span>Trust isn't an event. It's a commitment.</span></footer>

      {showAdd && (
        <div className="overlay">
          <div className="modal">
            <button className="close" onClick={() => setShowAdd(false)}>×</button>
            <h2>Grow the community.</h2>
            <label>Name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Participant name"/>
            <label>Role</label>
            <input value={role} onChange={e => setRole(e.target.value)} placeholder="Community role"/>
            <label>Type</label>
            <select value={type} onChange={e => setType(e.target.value)}>
              <option>AI Agent</option>
              <option>Human</option>
            </select>
            <button className="primary" onClick={addMember}>Add participant <ArrowUpRight size={16}/></button>
          </div>
        </div>
      )}
    </main>
  )
}
