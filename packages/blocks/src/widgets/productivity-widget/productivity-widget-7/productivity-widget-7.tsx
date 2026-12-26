import { MeetingCards } from '../shared/meeting-cards'
import type { ProductivityWidget7Props } from './types'

/** One card per meeting, with its title on a frame around the card: description, time, duration, tag, attendee avatars, a Join button and an optional actions menu. An empty list shows an empty state. */
export function ProductivityWidget7(props: Readonly<ProductivityWidget7Props>) {
  return <MeetingCards {...props} variant="frame" />
}
