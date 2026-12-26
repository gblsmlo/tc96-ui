import { MeetingCards } from '../shared/meeting-cards'
import type { ProductivityWidget6Props } from './types'

/** One card per meeting, with its title inside the card: description, time, duration, tag, attendee avatars, a Join button and an optional actions menu. An empty list shows an empty state. */
export function ProductivityWidget6(props: Readonly<ProductivityWidget6Props>) {
  return <MeetingCards {...props} variant="card" />
}
