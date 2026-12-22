import { TextBIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Toggle, type ToggleProps } from '@tc96/primitives/toggle'
import type { FormEvent } from 'react'

export const toggleArgs = { children: 'Bold' }

export const toggleSizes = [
  'sm',
  'default',
  'lg',
] as const satisfies ReadonlyArray<NonNullable<ToggleProps['size']>>

export const BoldIcon = () => <TextBIcon aria-hidden="true" />

export const LabelWithIconBefore = () => (
  <>
    <BoldIcon />
    Bold
  </>
)

export const ToggleSizeRow = (props: ToggleProps) => (
  <div className="flex items-center gap-3">
    {toggleSizes.map((size) => (
      <Toggle {...props} key={size} size={size}>
        {size}
      </Toggle>
    ))}
  </div>
)

export const ToggleBeforeNeighbour = (props: ToggleProps) => (
  <div className="flex items-center gap-3">
    <Toggle {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export type ToggleInFormArgs = { onSubmit?: () => void }

export const ToggleInForm = ({
  onSubmit,
  ...props
}: ToggleProps & ToggleInFormArgs) => (
  <form
    onSubmit={(event: FormEvent) => {
      event.preventDefault()
      onSubmit?.()
    }}
  >
    <Toggle {...props} />
  </form>
)
