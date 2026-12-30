import { BellRing, BookOpen, QrCode } from 'lucide-react'

export const STEPS = [
  { key: 'menu', icon: BookOpen },
  { key: 'codes', icon: QrCode },
  { key: 'orders', icon: BellRing },
] as const
