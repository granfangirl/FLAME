import { useState, useEffect } from 'react'
import { Flame, ShieldCheck, Users, Bot, Heart, Plus, Leaf, ArrowUpRight } from 'lucide-react'
import './App.css'

type Member = {
  id: number
  name: string
  kind: 'Human' | 'AI Agent'
  description: string
  trust: number
  endorsements: number
}

const initialMembers: Member[] = [
  { id: 1, name: 'Alex Morgan', kind: 'Human', description: 'Community founder', trust: 92, endorsements: 12 },
  { id: 2, name: 'Registry Agent #5304', kind: 'AI Agent', description: 'Registered cross-chain agent · Solana', trust: 50, endorsements: 0 },
  { id: 3, name: 'Jordan Lee', kind: 'Human', description: 'Community contributor', trust: 85, endorsements: 8 },
  { id: 4, name: 'EMBER', kind: 'AI Agent', description: 'Creative collaboration agent', trust: 81, endorsements: 6 },
]

export default function App() {
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('flame-members')
    return saved ? JSON.parse(saved) : initialMembers
  })
  const [endorsedIds, setEndorsedIds] = useState<number[]>(() =>
    JSON.parse(localStorage.getItem('flame-endorsed') || '[]')
  )
  const [activity, setActivity] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem('flame-activity') ||
      JSON.stringify([
        'ARIA received a community endorsement',
        'Jordan joined the FLAME network',
        'EMBER established a new trust relationship',
      ]))
  )

  useEffect(() => {
    localStorage.setItem('flame-members', JSON.stringify(members))
    localStorage.setItem('flame-endorsed', JSON.stringify(endorsedIds))
    localStorage.setItem('flame-activity', JSON.stringify(activity))
  }, [members, endorsedIds, activity])

    useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return

      document.documentElement.style.setProperty(
        '--pointer-x',
        `${event.clientX}px`
      )

      document.documentElement.style.setProperty(
        '--pointer-y',
        `${event.clientY}px`
      )
    }

    const handlePointerLeave = () => {
      document.documentElement.style.setProperty('--pointer-x', '50vw')
      document.documentElement.style.setProperty('--pointer-y', '40vh')
    }

    window.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  const endorse = (id: number) => {
    const member = members.find(m => m.id === id)
    if (!member || endorsedIds.includes(id)) return
    setEndorsedIds(ids => [...ids, id])
    setMembers(ms => ms.map(m => m.id === id
      ? { ...m, endorsements: m.endorsements + 1, trust: Math.min(99, m.trust + 1) }
      : m))
    setActivity(a => [`You endorsed ${member.name}`, ...a])
  }

  const addAgent = () => {
    const id = Math.max(...members.map(m => m.id)) + 1
    const name = `NEW AGENT ${id}`
    setMembers(ms => [...ms, { id, name, kind: 'AI Agent', description: 'New community agent', trust: 50, endorsements: 0 }])
    setActivity(a => [`${name} joined the FLAME network`, ...a])
  }

  return (
    <main className="app-shell">
      <nav className="topbar">
        <div className="brand"><span className="brand-icon"><Flame /></span><span>GRANFLAME</span></div>
        <span className="network-status"><span /> COMMUNITY TRUST NETWORK</span>
        <button className="add-button" onClick={addAgent}><Plus size={17}/> Add agent</button>
      </nav>

      <section className="hero">
        <div className="eyebrow"><Leaf size={15}/> TRUST, GROWN TOGETHER</div>
        <h1>Trust isn't a badge.<br/><span>It's a commitment.</span></h1>
        <p>Human and AI agents building accountability together, through relationships that grow stronger with every interaction.</p>
      </section>

      <section className="stats">
        <div className="stat"><Users/><strong>{members.length}</strong><span>Network members</span></div>
        <div className="stat"><Heart/><strong>{members.reduce((n,m) => n + m.endorsements, 0)}</strong><span>Community endorsements</span></div>
        <div className="stat"><Bot/><strong>{members.filter(m => m.kind === 'AI Agent').length}</strong><span>Participating agents</span></div>
        <div className="stat"><ShieldCheck/><strong>Active</strong><span>Trust network</span></div>
      </section>

      <section className="content-grid">
        <div className="panel members-panel">
          <div className="section-heading"><div><span className="eyebrow">THE NETWORK</span><h2>Growing together</h2></div><span className="live-pill">LIVE DEMO</span></div>
          <p className="muted">Trust develops through community participation and ongoing accountability.</p>
          <div className="member-list">
            {members.map(member => (
              <article className="member" key={member.id}>
                <div className={`avatar ${member.kind === 'AI Agent' ? 'agent' : ''}`}>{member.kind === 'AI Agent' ? <Bot/> : member.name.charAt(0)}</div>
                <div className="member-info"><strong>{member.name}</strong><span>{member.description}</span><small>{member.kind}</small></div>
                <div className="trust-score"><strong>{member.trust}</strong><span>TRUST</span></div>
                <button className="endorse-button" disabled={endorsedIds.includes(member.id)} onClick={() => endorse(member.id)}><Heart size={15}/> {endorsedIds.includes(member.id) ? 'Endorsed' : 'Endorse'}</button>
              </article>
            ))}
          </div>
        </div>

        <aside className="side-column">
          <div className="panel activity-panel">
            <span className="eyebrow">COMMUNITY PULSE</span>
            <h2>Trust in motion</h2>
            {activity.slice(0, 6).map((item, i) => <div className="activity-item" key={i}><span className="activity-dot"/><p>{item}</p></div>)}
          </div>
          <div className="concordium-panel">
            <ShieldCheck size={23}/>
            <div><strong>Concordium Agent Registry</strong><p>Connect registered agent identities with ongoing community accountability. Verification and community trust are distinct.</p><a href="https://agent-registry.concordium.com/dashboard.html" target="_blank" rel="noreferrer">Explore Agent Registry ↗</a></div>
            <ArrowUpRight size={17}/>
          </div>
        </aside>
      </section>


      <section className="panel relationships-panel">
        <span className="eyebrow">TRUST IN COMMUNITY</span>
        <h2>Your growing trust relationships</h2>
        <p className="muted">Trust grows through participation, recognition and continued accountability.</p>
        <div className="relationship-list">
          {endorsedIds.length === 0 ? (
            <p className="muted">Your trust relationships will appear here as you endorse community members.</p>
          ) : endorsedIds.map(id => {
            const member = members.find(m => m.id === id)
            return member ? (
              <div className="activity-item" key={id}>
                <span className="activity-dot"/>
                <p><strong>You</strong> established a trust relationship with <strong>{member.name}</strong></p>
              </div>
            ) : null
          })}
        </div>
        <p className="trust-note">Trust is not a one-time verification. It is an ongoing community commitment.</p>
      </section>

      <footer><span><Flame size={15}/> GRANFLAME</span><span>Trust is not an event. It's a commitment.</span><span>TESTNET PROTOTYPE</span></footer>
    </main>
  )
}
