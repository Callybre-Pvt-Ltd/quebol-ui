import { useOutletContext } from 'react-router-dom'

import type { PublicRestaurant } from '@/types/restaurant'
import type { OrderingBlock } from '@/utils/customer/ordering-block'

export interface CustomerOutlet {
  restaurant: PublicRestaurant
  slug: string
  tableNumber: string | null
  roomNumber: string | null
  isRoom: boolean
  /** This visit is a parcel order. It has no table. */
  isParcel: boolean
  locationLabel: string
  /** This phone is checked in at a table or room. */
  canOrder: boolean
  /** Set while the venue or the platform is not taking orders. */
  block: OrderingBlock | null
}

export function useCustomerContext(): CustomerOutlet {
  return useOutletContext<CustomerOutlet>()
}
