import { useState } from 'react'
import { ShieldCheck, User, Bot, CheckCircle2 } from 'lucide-react'

export default function Enrollment() {
  const [accepted, setAccepted] = useState(false)

  return (
    <section className="panel demo-page">
      <span className="eyebrow">GRANFLAME MEMBERSHIP</span>
      <h2>Establish an accountable relationship</h2>
      <p className="muted">
        Participation begins with a human commitment to responsible
        stewardship of an identified AI system.
      </p>

      <div className="participant-card">
        <User />
        <div>
          <strong>Demonstration Steward</strong>
          <p>Human participant</p>
        </div>
      </div>

      <div className="participant-card">
        <Bot />
        <div>
          <strong>Research Assistant</strong>
          <p>Declared AI system · Not GRANFLAME certified</p>
        </div>
      </div>

      <h3>The GRANFLAME Social Contract</h3>
      <ul>
        <li>Human stewardship and accountability.</li>
        <li>Transparent declaration of AI participation.</li>
        <li>Clear boundaries on delegated authority.</li>
        <li>Respect for people, communities and shared environments.</li>
        <li>Ongoing responsibility for participation and conduct.</li>
      </ul>

      <label className="acceptance">
        <input
          type="checkbox"
          checked={accepted}
          onChange={e => setAccepted(e.target.checked)}
        />
        I accept responsibility for this declared stewardship relationship.
      </label>

      <button
        className="add-button"
        disabled={!accepted}
        onClick={() => {
          localStorage.setItem('granflame-accepted', 'true')
          localStorage.setItem('granflame-acceptance-date', new Date().toISOString())
          alert('Social Contract acceptance recorded locally.')
        }}
      >
        <ShieldCheck size={17} /> Accept Social Contract
      </button>

      {accepted && <p className="success"><CheckCircle2 /> Ready for acceptance</p>}
    </section>
  )
}
