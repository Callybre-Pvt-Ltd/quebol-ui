import { CookingPot, Gauge } from 'lucide-react'

export type WaitGameId = 'catch' | 'spice'

export const WAIT_GAMES = [
  { id: 'catch', icon: CookingPot },
  { id: 'spice', icon: Gauge },
] as const
