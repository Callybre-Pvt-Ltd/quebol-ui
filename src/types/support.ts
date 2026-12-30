export const SUPPORT_CATEGORIES = ['ORDERS', 'MENU', 'BILLING', 'BUG', 'OTHER'] as const
export type SupportCategory = (typeof SUPPORT_CATEGORIES)[number]

export const SUPPORT_STATUSES = ['OPEN', 'IN_PROGRESS', 'RESOLVED'] as const
export type SupportStatus = (typeof SUPPORT_STATUSES)[number]

export interface SupportRequest {
  id: string
  subject: string
  message: string
  category: SupportCategory
  status: SupportStatus
  reply: string | null
  createdAt: string
  updatedAt: string
  createdByName: string | null
}

export interface CreateSupportRequest {
  subject: string
  message: string
  category: SupportCategory
}
