import { LockIcon } from '@phosphor-icons/react'
import { Toggle } from '@tc96/primitives/toggle'

export const LockToggle = ({
  locked,
  onLockedChange,
}: Readonly<{
  locked: boolean
  onLockedChange: (locked: boolean) => void
}>) => (
  <Toggle
    aria-label="Travar canvas"
    onPressedChange={onLockedChange}
    pressed={locked}
    size="sm"
    variant="outline"
  >
    <LockIcon aria-hidden="true" />
  </Toggle>
)
