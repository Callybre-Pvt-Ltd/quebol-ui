import type { OrderItem } from '@/types/order'
import { formatMoney } from '@/utils/format'

import { itemOptions } from './helper'
import { Amount, Line, List, Name, Quantity, Small, Text } from './styled'

/** What an order holds, as the server wrote it down. */
export function OrderLines({ items, currency }: { items: OrderItem[]; currency: string }) {
  return (
    <List>
      {items.map((item) => {
        const options = itemOptions(item)
        return (
          <Line key={item.id}>
            <Quantity>{item.quantity} ×</Quantity>
            <Text>
              <Name>{item.nameSnapshot}</Name>
              {options && <Small>{options}</Small>}
              {item.notes && <Small>{item.notes}</Small>}
            </Text>
            <Amount>{formatMoney(item.subtotal, currency)}</Amount>
          </Line>
        )
      })}
    </List>
  )
}
