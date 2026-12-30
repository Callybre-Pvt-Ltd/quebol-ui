import { Badge } from '@/components/global/badge'
import type { PaymentTone } from '@/constants/payment'
import type { Tone } from '@/styles/theme'

const TONES: Record<PaymentTone, Tone> = {
  good: 'success',
  bad: 'danger',
  wait: 'warning',
  quiet: 'neutral',
}

/** A payment, refund, settlement or account state, coloured by what it means. */
export function TonePill({ tone, label }: { tone: PaymentTone; label: string }) {
  return <Badge tone={TONES[tone]}>{label}</Badge>
}
