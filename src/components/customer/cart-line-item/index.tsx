import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { QuantityControl } from '@/components/global/quantity-control'
import { VegMark } from '@/components/global/veg-mark'
import type { CartLine } from '@/lib/cart/lines'
import type { QuoteLine } from '@/types/customer'
import { chosenOptions } from '@/utils/customer/dish'
import { formatMoney } from '@/utils/format'
import { hideBrokenImage } from '@/utils/image'

import { lineProblem } from './helper'
import {
  Actions,
  Body,
  Controls,
  Head,
  Line,
  Name,
  Options,
  Photo,
  Price,
  Problem,
  TextButton,
} from './styled'

export interface CartLineItemProps {
  line: CartLine
  /** The server's answer for this line. Null until the bill has caught up. */
  quoted: QuoteLine | null
  currency: string
  onIncrement: () => void
  onDecrement: () => void
  onRemove: () => void
  onEdit: () => void
}

export function CartLineItem({
  line,
  quoted,
  currency,
  onIncrement,
  onDecrement,
  onRemove,
  onEdit,
}: CartLineItemProps) {
  const { t } = useTranslation('guest')
  const problem = lineProblem(t, quoted)
  const options = chosenOptions(line.item, line.variantId, line.addonIds)

  return (
    <Line $problem={Boolean(problem)}>
      {line.item.imageUrl && (
        <Photo src={line.item.imageUrl} alt="" loading="lazy" onError={hideBrokenImage} />
      )}
      <Body>
        <Head>
          <VegMark veg={line.item.isVegetarian} size={16} />
          <Name>{line.item.name}</Name>
          {!problem && (
            <Price>{formatMoney(quoted?.lineTotal ?? line.unitPrice * line.quantity, currency)}</Price>
          )}
        </Head>
        {options.length > 0 && <Options>{options.join(', ')}</Options>}
        {line.notes && <Options>{t('cart.noteLabel', { note: line.notes })}</Options>}
        {problem ? (
          <Controls>
            <Problem>{problem.text}</Problem>
            <Button size="sm" variant="outline" onClick={problem.fixable ? onEdit : onRemove}>
              {t(problem.fixable ? 'cart.chooseAgain' : 'cart.remove')}
            </Button>
          </Controls>
        ) : (
          <Controls>
            <Actions>
              <TextButton type="button" onClick={onEdit}>
                {t('cart.edit')}
              </TextButton>
              <TextButton type="button" onClick={onRemove}>
                {t('cart.remove')}
              </TextButton>
            </Actions>
            <QuantityControl
              size="sm"
              value={line.quantity}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
            />
          </Controls>
        )}
      </Body>
    </Line>
  )
}
