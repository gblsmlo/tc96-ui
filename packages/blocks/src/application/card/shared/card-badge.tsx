import { Badge } from '@tc96/primitives/badge'
import type { CardBadgeData } from './types'

/** Badge for a card's accent, status or tag, built from `CardBadgeData`. Defaults to the `secondary` tone. */
export function CardBadge({
  label,
  tone = 'secondary',
}: Readonly<CardBadgeData>) {
  return <Badge variant={tone}>{label}</Badge>
}
