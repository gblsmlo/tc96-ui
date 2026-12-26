import { DeliveryCard } from '../shared/delivery-card'
import type { DeliveryWidget2Props } from './types'

/** One delivery with its title on a frame around the card: address, duration, tracking, optional notes and an optional actions menu. It shows its skeleton while there is no delivery and no error. */
export function DeliveryWidget2(props: Readonly<DeliveryWidget2Props>) {
  return <DeliveryCard {...props} variant="frame" />
}
