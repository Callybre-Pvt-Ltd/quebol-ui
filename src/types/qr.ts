export interface QrCode {
  id: string
  restaurantId: string
  label: string
  tableNumber: string | null
  roomNumber: string | null
  targetUrl: string
  imageDataUrl: string
  seats?: number | null
  area?: string | null
  kind?: 'TABLE' | 'ROOM' | 'REVIEW' | 'PARCEL'
}
