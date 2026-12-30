import { Download, Printer } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { GuestStatusBadge } from '@/components/customer/guest-status-badge'
import { OrderLines } from '@/components/customer/order-lines'
import { Button } from '@/components/global/button'
import { Modal } from '@/components/global/modal'
import { BillLines } from '@/components/orders/bill-lines'
import type { Order } from '@/types/order'
import type { PublicRestaurant, Restaurant } from '@/types/restaurant'

import { useThermalReceipt } from './helper'
import { Details, Section, Venue } from './styled'

export interface ThermalReceiptModalProps {
  open: boolean
  onClose: () => void
  order: Order
  restaurant: PublicRestaurant | Restaurant
}

export function ThermalReceiptModal({
  open,
  onClose,
  order,
  restaurant,
}: ThermalReceiptModalProps) {
  const { t } = useTranslation('guest')
  const receipt = useThermalReceipt(order, restaurant)

  return (
    <Modal
      open={open}
      size="sm"
      title={t('receipt.title')}
      onClose={onClose}
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            leftIcon={<Download aria-hidden />}
            onClick={receipt.handleDownload}
          >
            {t('receipt.download')}
          </Button>
          <Button
            type="button"
            leftIcon={<Printer aria-hidden />}
            onClick={receipt.handlePrint}
          >
            {t('receipt.print')}
          </Button>
        </>
      }
    >
      <Venue>
        <strong>{restaurant.name}</strong>
        {restaurant.address && <span>{restaurant.address}</span>}
        {restaurant.phone && <span>{restaurant.phone}</span>}
      </Venue>
      <Section>
        <Details>
          <dt>{t('receipt.order')}</dt>
          <dd>#{order.orderNumber}</dd>
          <dt>{t('receipt.date')}</dt>
          <dd>{receipt.dateStr}</dd>
          <dt>{t('receipt.place')}</dt>
          <dd>{receipt.locationLabel}</dd>
          {order.customer?.name && (
            <>
              <dt>{t('receipt.guest')}</dt>
              <dd>{order.customer.name}</dd>
            </>
          )}
          <dt>{t('receipt.status')}</dt>
          <dd>
            <GuestStatusBadge status={order.status} />
          </dd>
        </Details>
      </Section>
      <Section>
        <OrderLines items={order.items} currency={restaurant.currency} />
      </Section>
      <Section>
        <BillLines
          currency={restaurant.currency}
          taxLabel={restaurant.taxLabel}
          subtotal={order.subtotal}
          discount={order.discount}
          serviceCharge={order.serviceCharge}
          tax={order.tax}
          total={order.total}
        />
      </Section>
    </Modal>
  )
}
