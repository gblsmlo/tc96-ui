import { DeliveryCard } from '../shared/delivery-card'
import type { DeliveryWidget1Props } from './types'

/** One delivery with its title inside the card: address, duration, tracking, optional notes and an optional actions menu. It shows its skeleton while there is no delivery and no error. */
export function DeliveryWidget1(props: Readonly<DeliveryWidget1Props>) {
  return <DeliveryCard {...props} variant="card" />
}
