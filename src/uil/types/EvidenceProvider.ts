export interface EvidenceRequest {
  contractHash: string
  enrollmentReference: string
}

export interface EvidenceResult {
  provider: string
  network: string
  transactionHash: string
  explorerUrl: string
  submittedAt: string
}

export interface EvidenceProvider {
  readonly name: string
  submitEvidence(request: EvidenceRequest): Promise<EvidenceResult>
}
