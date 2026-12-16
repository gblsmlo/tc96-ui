import { CheckIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'

export const badgeLabel = 'Active'

export const badgeArgs = { children: badgeLabel }

export const LabelWithIcon = () => (
  <>
    <CheckIcon aria-hidden="true" />
    {badgeLabel}
  </>
)

export const BadgeSizeRow = ({ icon = false }: { icon?: boolean }) => (
  <div className="flex items-center gap-2">
    <Badge data-pixels={icon ? 12 : 20}>
      {icon ? <LabelWithIcon /> : badgeLabel}
    </Badge>
    <Badge data-pixels={icon ? 14 : 24} size="large">
      {icon ? <LabelWithIcon /> : badgeLabel}
    </Badge>
  </div>
)

export const DisabledBadgeBeforeButton = () => (
  <div className="flex items-center gap-2">
    <Badge render={<button disabled type="button" />}>{badgeLabel}</Badge>
    <button type="button">Next</button>
  </div>
)
