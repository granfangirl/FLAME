import { SearchCheck, ShieldCheck } from 'lucide-react'

export default function Inspection() {
  const accepted = localStorage.getItem('granflame-accepted') === 'true'
  const acceptanceDate = localStorage.getItem('granflame-acceptance-date')

  return (
    <section className="panel demo-page">
      <span className="eyebrow">INDEPENDENT INSPECTION</span>
      <h2>Inspect the accountability record</h2>
      <p className="muted">
        Separate GRANFLAME declarations and decisions from independently
        verifiable external evidence.
      </p>

      <div className="inspection-row">
        <SearchCheck />
        <div>
          <strong>Human participant</strong>
          <p>Demonstration Steward · Declared</p>
        </div>
      </div>

      <div className="inspection-row">
        <ShieldCheck />
        <div>
          <strong>Social Contract acceptance</strong>
          <p>{accepted ? 'Accepted and recorded locally' : 'Awaiting acceptance'}</p>
          {acceptanceDate && <small>{new Date(acceptanceDate).toLocaleString()}</small>}
        </div>
      </div>

      <div className="inspection-row">
        <ShieldCheck />
        <div>
          <strong>AI system</strong>
          <p>Research Assistant · Declared, not certified</p>
        </div>
      </div>

      <div className="inspection-row">
        <SearchCheck />
        <div>
          <strong>Concordium evidence</strong>
          <p>Not yet submitted · No transaction reference</p>
        </div>
      </div>

      <h3>Evidence classification</h3>
      <ul>
        <li><strong>Declared:</strong> Information supplied by participants.</li>
        <li><strong>Recorded:</strong> Information held in GRANFLAME records.</li>
        <li><strong>Externally evidenced:</strong> Information supported by an independently inspectable external transaction.</li>
        <li><strong>Certified:</strong> A separate GRANFLAME assessment, not implied by enrollment.</li>
      </ul>

      <p className="trust-note">
        Accountability is not established by a blockchain transaction alone.
        It is an ongoing relationship and commitment.
      </p>
    </section>
  )
}
