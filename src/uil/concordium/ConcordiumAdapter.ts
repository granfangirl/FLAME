import type {
  EvidenceProvider,
  EvidenceRequest,
  EvidenceResult,
} from '../types/EvidenceProvider'

/**
 * GRANFLAME Concordium provider adapter.
 *
 * This is an architectural scaffold, not a live transaction implementation.
 * A signing account and real Testnet transaction submission must be connected
 * before this adapter can return genuine evidence.
 */
export class ConcordiumAdapter implements EvidenceProvider {
  readonly name = 'Concordium'

  async submitEvidence(
    _request: EvidenceRequest,
  ): Promise<EvidenceResult> {
    throw new Error(
      'Concordium adapter is not connected to a signing account.',
    )
  }
}
