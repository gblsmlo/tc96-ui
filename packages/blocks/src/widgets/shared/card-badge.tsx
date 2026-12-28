import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Badge } from '@tc96/primitives/badge'
import type { CardBadgeData } from './types'

/** Badge for a card's accent or status, built from `CardBadgeData`: a `Badge` for `secondary` (the default) and `outline`, a `StatusBadge` for a status. */
export function CardBadge({
  label,
  tone = 'secondary',
}: Readonly<CardBadgeData>) {
  if (tone === 'outline' || tone === 'secondary')
    return <Badge variant={tone}>{label}</Badge>
  return <StatusBadge status={tone}>{label}</StatusBadge>
}
