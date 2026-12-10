import { ShieldCheck, ExternalLink } from 'lucide-react'

export default function Evidence() {
  return (
    <section className="panel demo-page">
      <span className="eyebrow">FLAME UNIFIED INTEGRATION LAYER</span>
      <h2>Independent evidence infrastructure</h2>
      <p className="muted">
        GRANFLAME maintains its own accountability records while using
        external providers to support independently inspectable evidence.
      </p>

      <div className="evidence-card">
        <ShieldCheck size={28} />
        <div>
          <strong>Concordium Testnet</strong>
          <p>External evidence provider</p>
          <span className="status-label">Adapter scaffold · Not connected</span>
        </div>
      </div>

      <h3>Evidence workflow</h3>
      <ol>
        <li>Canonicalise the accepted Social Contract.</li>
        <li>Calculate its cryptographic SHA-256 hash.</li>
        <li>Submit a registered-data transaction through the Concordium adapter.</li>
        <li>Capture the transaction reference and network.</li>
        <li>Associate the evidence reference with the GRANFLAME enrollment.</li>
      </ol>

      <p className="muted">
        No blockchain transaction has been submitted by this demonstration yet.
        A real transaction requires a connected signing account and Testnet CCD.
      </p>

      <a
        className="registry-link"
        href="https://ccdscan.io/?d=Testnet"
        target="_blank"
        rel="noreferrer"
      >
        Explore Concordium Testnet <ExternalLink size={14} />
      </a>
    </section>
  )
}
