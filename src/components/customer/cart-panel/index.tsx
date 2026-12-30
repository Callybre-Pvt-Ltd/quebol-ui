import { ShoppingBag } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { CartBill } from '@/components/customer/cart-bill'
import { CartLineItem } from '@/components/customer/cart-line-item'
import { Button } from '@/components/global/button'
import type { CartLine } from '@/lib/cart/lines'

import { useCartPanel } from './helper'
import { Empty, Foot, Head, Lines, Panel, Title } from './styled'

export interface CartPanelProps {
  slug: string
  restaurantId: string
  currency: string
  onEdit: (line: CartLine) => void
  onReview: () => void
}

/** The cart, kept open beside the menu on a wide screen. */
export function CartPanel({ slug, restaurantId, currency, onEdit, onReview }: CartPanelProps) {
  const { t } = useTranslation(['guest', 'common'])
  const { cart, bill, shortBy, remove } = useCartPanel(slug, restaurantId)

  return (
    <Panel aria-label={t('cart.title')}>
      <Head>
        <Title>{t('cart.title')}</Title>
        {cart.count > 0 && <span>{t('common:labels.items', { count: cart.count })}</span>}
      </Head>
      {cart.count === 0 ? (
        <Empty>
          <ShoppingBag aria-hidden />
          <p>{t('cart.emptyHint')}</p>
        </Empty>
      ) : (
        <>
          <Lines>
            {cart.lines.map((line, index) => (
              <CartLineItem
                key={line.lineId}
                line={line}
                quoted={bill.lineAt(index)}
                currency={currency}
                onIncrement={() => cart.increment(line.lineId)}
                onDecrement={() => cart.decrement(line.lineId)}
                onRemove={() => remove(line, index)}
                onEdit={() => onEdit(line)}
              />
            ))}
          </Lines>
          <Foot>
            <CartBill bill={bill} currency={currency} shortBy={shortBy} />
            <Button size="lg" fullWidth onClick={onReview}>
              {t('cart.review')}
            </Button>
          </Foot>
        </>
      )}
    </Panel>
  )
}
