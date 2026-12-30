import { api } from '@/lib/api/client'
import type { Page } from '@/types/common'
import type {
  Checkout,
  ConnectMerchantPayload,
  CreateRefundPayload,
  ListPaymentsParams,
  MerchantState,
  Payment,
  PaymentState,
} from '@/types/payment'

const base = (restaurantId: string) => `/restaurants/${restaurantId}/payments`

export const paymentsApi = {
  // ── Guest ──
  async start(orderId: string, phone?: string): Promise<Checkout> {
    const { data } = await api.post<Checkout>(`/orders/${orderId}/payments`, { phone })
    return data
  },
  /** Has the API ask Cashfree whether this ticket is paid. */
  async verify(orderId: string): Promise<PaymentState> {
    const { data } = await api.post<PaymentState>(`/orders/${orderId}/payments/verify`)
    return data
  },

  // ── Dashboard ──
  async merchant(restaurantId: string): Promise<MerchantState> {
    const { data } = await api.get<MerchantState>(`${base(restaurantId)}/merchant`)
    return data
  },
  async connect(restaurantId: string, payload: ConnectMerchantPayload): Promise<MerchantState> {
    const { data } = await api.post<MerchantState>(`${base(restaurantId)}/merchant`, payload)
    return data
  },
  async onboardingLink(restaurantId: string): Promise<string> {
    const { data } = await api.post<{ url: string }>(
      `${base(restaurantId)}/merchant/onboarding-link`,
    )
    return data.url
  },
  async refreshMerchant(restaurantId: string): Promise<MerchantState> {
    const { data } = await api.post<MerchantState>(`${base(restaurantId)}/merchant/refresh`)
    return data
  },
  async list(restaurantId: string, params: ListPaymentsParams): Promise<Page<Payment>> {
    const { data } = await api.get<Page<Payment>>(base(restaurantId), {
      params,
      paramsSerializer: { indexes: null },
    })
    return data
  },
  async refresh(restaurantId: string, paymentId: string): Promise<Payment> {
    const { data } = await api.post<Payment>(`${base(restaurantId)}/${paymentId}/refresh`)
    return data
  },
  async refund(
    restaurantId: string,
    paymentId: string,
    payload: CreateRefundPayload,
    idempotencyKey: string,
  ): Promise<Payment> {
    const { data } = await api.post<Payment>(
      `${base(restaurantId)}/${paymentId}/refunds`,
      payload,
      { headers: { 'Idempotency-Key': idempotencyKey } },
    )
    return data
  },
}
