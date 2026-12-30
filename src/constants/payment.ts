import type {
  MerchantStatus,
  PaymentAttemptStatus,
  RefundStatus,
  SettlementStatus,
} from '@/types/payment'

export type PaymentTone = 'good' | 'bad' | 'wait' | 'quiet'

export const PAYMENT_TONE: Record<PaymentAttemptStatus, PaymentTone> = {
  INITIATED: 'quiet',
  PENDING: 'wait',
  SUCCESS: 'good',
  FAILED: 'bad',
  EXPIRED: 'quiet',
}

export const REFUND_TONE: Record<RefundStatus, PaymentTone> = {
  REQUESTED: 'wait',
  PENDING: 'wait',
  ON_HOLD: 'wait',
  SUCCESS: 'good',
  CANCELLED: 'quiet',
  FAILED: 'bad',
}

export const SETTLEMENT_TONE: Record<SettlementStatus, PaymentTone> = {
  PENDING: 'wait',
  SUCCESS: 'good',
  FAILED: 'bad',
}

export const PAYMENTS_PAGE_SIZE = 20

/** The venue has an account in name only: show the form, not a status. */
export const UNCONNECTED_STATUSES: ReadonlyArray<MerchantStatus> = ['NOT_STARTED', 'FAILED']

/** The owner has something to finish on Cashfree's site. */
export const RESUMABLE_STATUSES: ReadonlyArray<MerchantStatus> = [
  'MERCHANT_CREATED',
  'PENDING_EMAIL_VERIFICATION',
  'EMAIL_VERIFIED',
  'KYC_PENDING',
  'KYC_REJECTED',
]

export const MERCHANT_TONE: Record<MerchantStatus, PaymentTone> = {
  NOT_STARTED: 'quiet',
  MERCHANT_CREATED: 'wait',
  PENDING_EMAIL_VERIFICATION: 'wait',
  EMAIL_VERIFIED: 'wait',
  KYC_PENDING: 'wait',
  KYC_SUBMITTED: 'wait',
  KYC_UNDER_REVIEW: 'wait',
  KYC_REJECTED: 'bad',
  KYC_APPROVED: 'wait',
  ACTIVE: 'good',
  SUSPENDED: 'bad',
  FAILED: 'bad',
}
