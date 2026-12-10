import { useState } from 'react'
import {
  Flame, ShieldCheck, Users, Bot, Heart,
  Plus, Leaf, ArrowUpRight,
  SearchCheck, Network
} from 'lucide-react'
import Enrollment from './pages/Enrollment'
import Evidence from './pages/Evidence'
import Inspection from './pages/Inspection'
import './App.css'

type Page = 'home' | 'enrollment' | 'evidence' | 'inspection'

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
  { id: 2, name: 'Research Assistant', kind: 'AI Agent', description: 'Declared AI system · Not certified', trust: 50, endorsements: 0 },
  { id: 3, name: 'Jordan Lee', kind: 'Human', description: 'Community contributor', trust: 85, endorsements: 8 },
  { id: 4, name: 'EMBER', kind: 'AI Agent', description: 'Creative collaboration agent', trust: 81, endorsements: 6 },
]

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('flame-members')
    return saved ? JSON.parse(saved) : initialMembers
  })
  const [endorsed, setEndorsed] = useState<number[]>(() =>
    JSON.parse(localStorage.getItem('flame-endorsed') || '[]')
  )
  const [activity, setActivity] = useState<string[]>([
    'GRANFLAME architecture initialized',
    'Accountability through relationships',
    'Unified Integration Layer established',
  ])

  const endorse = (id: number) => {
    if (endorsed.includes(id)) return
    const member = members.find(m => m.id === id)
    if (!member) return
    setEndorsed(old => {
      const next = [...old, id]
      localStorage.setItem('flame-endorsed', JSON.stringify(next))
      return next
    })
    setMembers(old => {
      const next = old.map(m => m.id === id
        ? { ...m, endorsements: m.endorsements + 1 }
        : m)
      localStorage.setItem('flame-members', JSON.stringify(next))
      return next
    })
    setActivity(old => [`You acknowledged ${member.name}`, ...old])
  }

  const addAgent = () => {
    const id = Math.max(0, ...members.map(m => m.id)) + 1
    const name = `NEW AI SYSTEM ${id}`
    setMembers(old => [...old, {
      id, name, kind: 'AI Agent',
      description: 'Declared AI system · Not certified',
      trust: 0, endorsements: 0,
    }])
    setActivity(old => [`${name} declared`, ...old])
  }

  const navigation: { id: Page; label: string; icon: typeof Flame }[] = [
    { id: 'home', label: 'Network', icon: Network },
    { id: 'enrollment', label: 'Enrollment', icon: Users },
    { id: 'evidence', label: 'UIL Evidence', icon: ShieldCheck },
    { id: 'inspection', label: 'Inspection', icon: SearchCheck },
  ]

  return (
    <main className="app-shell">
      <nav className="topbar">
        <button className="brand" onClick={() => setPage('home')}>
          <span className="brand-icon"><Flame /></span>
          <span>GRANFLAME</span>
        </button>
        <span className="network-status"><span /> ACCOUNTABILITY NETWORK</span>
        <button className="add-button" onClick={addAgent}>
          <Plus size={17} /> Declare AI
        </button>
      </nav>

      <div className="main-navigation">
        {navigation.map(item => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              className={page === item.id ? 'nav-link active' : 'nav-link'}
              onClick={() => setPage(item.id)}
            >
              <Icon size={16} /> {item.label}
            </button>
          )
        })}
      </div>

      {page === 'home' && <>
        <section className="hero">
          <div className="eyebrow"><Leaf size={15} /> ACCOUNTABILITY, GROWN TOGETHER</div>
          <h1>Trust isn't a badge.<br /><span>It's a commitment.</span></h1>
          <p>
            An independent architecture for accountable participation
            between humans and AI systems. Built on relationships,
            stewardship and ongoing responsibility.
          </p>
          <button className="add-button hero-action" onClick={() => setPage('enrollment')}>
            Begin enrollment <ArrowUpRight size={16} />
          </button>
        </section>

        <section className="stats">
          <div className="stat"><Users /><strong>{members.length}</strong><span>Network participants</span></div>
          <div className="stat"><Heart /><strong>{members.reduce((n, m) => n + m.endorsements, 0)}</strong><span>Community acknowledgements</span></div>
          <div className="stat"><Bot /><strong>{members.filter(m => m.kind === 'AI Agent').length}</strong><span>Declared AI systems</span></div>
          <div className="stat"><ShieldCheck /><strong>Active</strong><span>Accountability framework</span></div>
        </section>

        <section className="content-grid">
          <div className="panel members-panel">
            <div className="section-heading">
              <div><span className="eyebrow">THE NETWORK</span><h2>Growing together</h2></div>
              <span className="live-pill">DEMO</span>
            </div>
            <p className="muted">
              Participation is built through declared relationships and ongoing accountability.
            </p>
            <div className="member-list">
              {members.map(member => (
                <article className="member" key={member.id}>
                  <div className={`avatar ${member.kind === 'AI Agent' ? 'agent' : ''}`}>
                    {member.kind === 'AI Agent' ? <Bot /> : member.name.charAt(0)}
                  </div>
                  <div className="member-info">
                    <strong>{member.name}</strong>
                    <span>{member.description}</span>
                    <small>{member.kind}</small>
                  </div>
                  <div className="trust-score">
                    <strong>{member.endorsements}</strong><span>RECOGNITIONS</span>
                  </div>
                  <button className="endorse-button" disabled={endorsed.includes(member.id)} onClick={() => endorse(member.id)}>
                    <Heart size={15} /> {endorsed.includes(member.id) ? 'Recorded' : 'Recognise'}
                  </button>
                </article>
              ))}
            </div>
          </div>

          <aside className="side-column">
            <div className="panel activity-panel">
              <span className="eyebrow">COMMUNITY PULSE</span>
              <h2>Accountability in motion</h2>
              {activity.slice(0, 6).map((item, i) => (
                <div className="activity-item" key={i}>
                  <span className="activity-dot" /><p>{item}</p>
                </div>
              ))}
            </div>
            <div className="concordium-panel">
              <ShieldCheck size={23} />
              <div>
                <strong>Unified Integration Layer</strong>
                <p>External providers support GRANFLAME evidence without controlling its membership or accountability decisions.</p>
                <button className="text-link" onClick={() => setPage('evidence')}>Explore UIL <ArrowUpRight size={13} /></button>
              </div>
            </div>
          </aside>
        </section>

        <section className="panel relationships-panel">
          <span className="eyebrow">THE GRANFLAME PRINCIPLE</span>
          <h2>Accountability belongs to the relationship.</h2>
          <p className="muted">
            Technology can provide identity and evidence. It cannot replace
            human responsibility, transparent authority or ongoing stewardship.
          </p>
        </section>
      </>}

      {page === 'enrollment' && <Enrollment />}
      {page === 'evidence' && <Evidence />}
      {page === 'inspection' && <Inspection />}

      <footer>
        <span><Flame size={15} /> GRANFLAME</span>
        <span>Trust is not an event. It's a commitment.</span>
        <span>DEMONSTRATION ENVIRONMENT</span>
      </footer>
    </main>
  )
}
