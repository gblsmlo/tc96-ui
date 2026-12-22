import { CheckIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'

export const badgeLabel = 'Active'

export const badgeArgs = { children: badgeLabel }

export const LabelWithIcon = ({ iconTestId }: { iconTestId?: string }) => (
  <>
    <CheckIcon aria-hidden="true" data-testid={iconTestId} />
    {badgeLabel}
  </>
)

export const badgeSizeRows = [
  { size: 'default', height: 20, icon: 12 },
  { size: 'large', height: 24, icon: 14 },
] as const

export const BadgeSizeRow = ({ icon = false }: { icon?: boolean }) => (
  <div className="flex items-center gap-2">
    {badgeSizeRows.map(({ size }) => (
      <Badge data-testid={size} key={size} size={size}>
        {icon ? <LabelWithIcon iconTestId={`${size}-icon`} /> : badgeLabel}
      </Badge>
    ))}
  </div>
)

export const DisabledBadgeBeforeButton = () => (
  <div className="flex items-center gap-2">
    <Badge render={<button disabled type="button" />}>{badgeLabel}</Badge>
    <button type="button">Next</button>
  </div>
)
