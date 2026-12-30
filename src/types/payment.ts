import type { OrderPaymentStatus, OrderStatus } from '@/types/order'

export type CashfreeEnvironment = 'sandbox' | 'production'

export type MerchantStatus =
  | 'NOT_STARTED'
  | 'MERCHANT_CREATED'
  | 'PENDING_EMAIL_VERIFICATION'
  | 'EMAIL_VERIFIED'
  | 'KYC_PENDING'
  | 'KYC_SUBMITTED'
  | 'KYC_UNDER_REVIEW'
  | 'KYC_REJECTED'
  | 'KYC_APPROVED'
  | 'ACTIVE'
  | 'SUSPENDED'
  | 'FAILED'

export interface MerchantState {
  /** False when the platform itself has online payments switched off. */
  available: boolean
  environment: CashfreeEnvironment
  currencySupported: boolean
  status: MerchantStatus
  merchantIdMasked: string | null
  merchantEmailMasked: string | null
  errorCode: string | null
  lastSyncedAt: string | null
  activatedAt: string | null
}

export interface ConnectMerchantPayload {
  name: string
  email: string
  phone: string
}

export type PaymentAttemptStatus = 'INITIATED' | 'PENDING' | 'SUCCESS' | 'FAILED' | 'EXPIRED'

/** Somebody has to decide something about this money. */
export type PaymentReview =
  | 'AMOUNT_MISMATCH'
  | 'LATE_PAYMENT'
  | 'DUPLICATE_PAYMENT'
  | 'AUTO_REFUNDED'

export type RefundStatus =
  | 'REQUESTED'
  | 'PENDING'
  | 'ON_HOLD'
  | 'SUCCESS'
  | 'CANCELLED'
  | 'FAILED'

export type SettlementStatus = 'PENDING' | 'SUCCESS' | 'FAILED'

export interface Checkout {
  orderId: string
  orderStatus: OrderStatus
  paymentStatus: OrderPaymentStatus
  /** Absent once there is nothing left to pay. */
  paymentSessionId: string | null
  environment: CashfreeEnvironment
  expiresAt: string | null
}

export interface PaymentState {
  orderId: string
  orderStatus: OrderStatus
  paymentStatus: OrderPaymentStatus
  attemptStatus: PaymentAttemptStatus | null
  /** Cashfree's word for the latest try. Null means nobody has tried yet. */
  lastTry: string | null
  expiresAt: string | null
}

export interface PaymentRefund {
  id: string
  amount: number
  currency: string
  status: RefundStatus
  reason: string | null
  statusDescription: string | null
  bankReference: string | null
  createdAt: string
  processedAt: string | null
}

export interface PaymentSettlement {
  status: SettlementStatus
  statusDescription: string | null
  serviceCharge: number | null
  serviceTax: number | null
  settlementAmount: number | null
  utr: string | null
  initiatedAt: string | null
  settledAt: string | null
  updatedAt: string
}

export interface Payment {
  id: string
  orderId: string
  orderNumber: number
  orderStatus: OrderStatus
  tableNumber: string | null
  roomNumber: string | null
  amount: number
  currency: string
  status: PaymentAttemptStatus
  lastTry: string | null
  failureReason: string | null
  paymentGroup: string | null
  bankReference: string | null
  review: PaymentReview | null
  /** The kitchen turned the ticket away after it was paid for. */
  refundDue: boolean
  refundedAmount: number
  refundableAmount: number
  createdAt: string
  paidAt: string | null
  refunds: PaymentRefund[]
  /** Null until Cashfree has reported anything about paying it out. */
  settlement: PaymentSettlement | null
}

export interface CreateRefundPayload {
  amount: number
  reason: string
}

export interface ListPaymentsParams {
  status?: PaymentAttemptStatus[]
  page?: number
  pageSize?: number
}
