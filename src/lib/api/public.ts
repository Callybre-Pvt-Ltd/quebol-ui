import { api } from '@/lib/api/client'
import type { LogEventPayload } from '@/types/analytics'
import type { CreateCustomerSessionPayload, CustomerSession, Quote } from '@/types/customer'
import type { Menu, Upsells } from '@/types/menu'
import type { PublicOffer } from '@/types/offer'
import type { CreateOrderItemPayload, Order } from '@/types/order'
import type { PublicRestaurant } from '@/types/restaurant'

export const publicApi = {
  async getRestaurant(slug: string): Promise<PublicRestaurant> {
    const { data } = await api.get<PublicRestaurant>(`/public/restaurants/${slug}`)
    return data
  },
  async getMenu(slug: string): Promise<Menu> {
    const { data } = await api.get<Menu>(`/public/restaurants/${slug}/menu`)
    return data
  },
  async getOffers(slug: string): Promise<PublicOffer[]> {
    const { data } = await api.get<PublicOffer[]>(
      `/public/restaurants/${slug}/offers`,
    )
    return data
  },
  /** Prices a basket exactly as placing it would. Nothing is created. */
  async quote(
    slug: string,
    payload: { items: CreateOrderItemPayload[]; couponCode: string | null },
  ): Promise<Quote> {
    const { data } = await api.post<Quote>(`/public/restaurants/${slug}/quote`, payload)
    return data
  },
  async getUpsells(slug: string, menuItemId: string): Promise<Upsells> {
    const { data } = await api.get<Upsells>(
      `/public/restaurants/${slug}/menu-items/${menuItemId}/upsells`,
    )
    return data
  },
  async logEvent(slug: string, payload: LogEventPayload): Promise<void> {
    await api.post(`/public/restaurants/${slug}/events`, payload)
  },
  /** Check in. The only response that ever carries the session's token. */
  async createSession(
    payload: CreateCustomerSessionPayload,
  ): Promise<CustomerSession & { token: string }> {
    const { data } = await api.post<CustomerSession & { token: string }>(
      '/public/customer-sessions',
      payload,
    )
    return data
  },
  // Addressed as "mine" throughout: the session is identified by the token on
  // the request, never by an id in the path. An id in a URL is a credential
  // anybody can copy, which is how a second phone used to reach the first one's
  // table.
  async getSession(): Promise<CustomerSession> {
    const { data } = await api.get<CustomerSession>('/public/customer-sessions/me')
    return data
  },
  async getOpenOrder(): Promise<Order | null> {
    const { data, status } = await api.get<Order | ''>(
      '/public/customer-sessions/me/open-order',
    )
    if (status === 204 || !data) return null
    return data
  },
  async closeSession(): Promise<CustomerSession> {
    const { data } = await api.post<CustomerSession>('/public/customer-sessions/me/close')
    return data
  },
  async getTableStatus(
    slug: string,
    params: { table?: string | null; room?: string | null },
  ): Promise<{ isOccupied: boolean; tableNumber: string | null; roomNumber: string | null }> {
    const { data } = await api.get<{
      isOccupied: boolean
      tableNumber: string | null
      roomNumber: string | null
    }>(`/public/restaurants/${slug}/table-status`, { params })
    return data
  },
}
