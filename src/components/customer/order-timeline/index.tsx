import { Timeline } from '@/components/global/timeline'
import type { Order } from '@/types/order'

import { useOrderTimeline } from './helper'

/** Where the order is and when it got there, from the order's own history. */
export function OrderTimeline({ order }: { order: Order }) {
  return <Timeline {...useOrderTimeline(order)} />
}
