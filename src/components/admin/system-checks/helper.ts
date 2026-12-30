import type { Tone } from '@/styles/theme'
import type { SystemCheck } from '@/types/admin'

/** Only these are really contacted. For the rest the server knows it is set up, nothing more. */
const CONTACTED: ReadonlyArray<SystemCheck['key']> = ['database', 'cache']

export function checkView(check: SystemCheck): { status: string; tone: Tone } {
  if (check.status === 'DOWN') return { status: 'DOWN', tone: 'danger' }
  if (check.status === 'OFF') return { status: 'OFF', tone: 'neutral' }
  if (CONTACTED.includes(check.key)) return { status: 'live', tone: 'success' }
  return { status: 'configured', tone: 'info' }
}
