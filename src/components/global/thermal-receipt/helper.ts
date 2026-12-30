import { useTranslation } from 'react-i18next'

import type { Order } from '@/types/order'
import type { PublicRestaurant, Restaurant } from '@/types/restaurant'
import { printHtml, receiptHtml } from '@/utils/orders/print'

function formatReceiptDate(isoDate: string): string {
  try {
    const d = new Date(isoDate)
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  } catch {
    return isoDate
  }
}

function downloadReceiptHtml(
  order: Order,
  restaurant: PublicRestaurant | Restaurant,
): void {
  const html = receiptHtml(order, restaurant)
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `Receipt-${restaurant.name.replace(/\s+/g, '_')}-Order-${order.orderNumber}.html`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function useThermalReceipt(
  order: Order,
  restaurant: PublicRestaurant | Restaurant,
) {
  const { t } = useTranslation('guest')
  const dateStr = formatReceiptDate(order.createdAt)
  const locationLabel = order.orderType === 'PARCEL'
    ? t('place.parcel')
    : order.roomNumber
    ? t('place.room', { number: order.roomNumber })
    : order.tableNumber
      ? t('place.table', { number: order.tableNumber })
      : t('receipt.walkIn')

  return {
    dateStr,
    locationLabel,
    handlePrint: () => printHtml(receiptHtml(order, restaurant)),
    handleDownload: () => downloadReceiptHtml(order, restaurant),
  }
}
