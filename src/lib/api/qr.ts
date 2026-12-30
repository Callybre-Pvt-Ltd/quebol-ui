import { api } from '@/lib/api/client'
import type { QrCode } from '@/types/qr'

export interface CreateQrPayload {
  label: string
  tableNumber?: string | null
  roomNumber?: string | null
  kind?: 'TABLE' | 'ROOM'
  seats?: number | null
  area?: string | null
}

export interface UpdateQrPayload {
  label?: string
  tableNumber?: string | null
  roomNumber?: string | null
  seats?: number | null
  area?: string | null
}

export const qrApi = {
  async list(restaurantId: string): Promise<QrCode[]> {
    const { data } = await api.get<QrCode[]>(`/restaurants/${restaurantId}/qr`)
    return data
  },
  async create(restaurantId: string, payload: CreateQrPayload): Promise<QrCode> {
    const { data } = await api.post<QrCode>(
      `/restaurants/${restaurantId}/qr`,
      payload,
    )
    return data
  },
  async createBatch(restaurantId: string, items: CreateQrPayload[]): Promise<QrCode[]> {
    const { data } = await api.post<QrCode[]>(
      `/restaurants/${restaurantId}/qr/batch`,
      { items },
    )
    return data
  },
  async update(restaurantId: string, qrId: string, payload: UpdateQrPayload): Promise<QrCode> {
    const { data } = await api.patch<QrCode>(
      `/restaurants/${restaurantId}/qr/${qrId}`,
      payload,
    )
    return data
  },
  async regenerate(restaurantId: string, qrId: string): Promise<QrCode> {
    const { data } = await api.post<QrCode>(
      `/restaurants/${restaurantId}/qr/${qrId}/regenerate`,
    )
    return data
  },
  async remove(restaurantId: string, qrId: string): Promise<void> {
    await api.delete(`/restaurants/${restaurantId}/qr/${qrId}`)
  },
  async review(restaurantId: string): Promise<QrCode> {
    const { data } = await api.get<QrCode>(`/restaurants/${restaurantId}/qr/review`)
    return data
  },
}
