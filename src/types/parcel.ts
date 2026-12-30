export interface ParcelRules {
  allowAsap: boolean
  allowScheduled: boolean
  requireName: boolean
  requirePhone: boolean
  requireNote: boolean
  pickupInstructions: string | null
  payAtPickup: boolean
}

export interface PublicParcel extends ParcelRules {
  enabled: boolean
  accepting: boolean
  reason: 'OFF' | 'PAUSED' | null
  pausedUntil: string | null
}

export interface ParcelSettings extends ParcelRules {
  enabled: boolean
  isPaused: boolean
  minLeadMinutes: number
  maxAdvanceDays: number
  slotMinutes: number
  prepMinutes: number | null
  maxOpenOrders: number | null
  maxPerSlot: number | null
  applyServiceCharge: boolean
  platformEnabled: boolean
}

export interface PickupOptions {
  asap: boolean
  asapReason: 'OFF' | 'CLOSED' | 'FULL' | null
  prepMinutes: number | null
  today: string
  slots: { at: string; day: string; time: string; full: boolean }[]
}
