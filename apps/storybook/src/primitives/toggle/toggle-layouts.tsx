import { TextBIcon } from '@phosphor-icons/react'
import { Toggle, type ToggleProps } from '@tc96/primitives/toggle'

type ComposedToggleProps = Omit<ToggleProps, 'children'> & {
  icon?: boolean
  iconOnly?: boolean
  label?: string
}

export const ComposedToggle = ({
  icon,
  iconOnly,
  label = 'Bold',
  ...props
}: Readonly<ComposedToggleProps>) => (
  <Toggle aria-label={iconOnly ? label : undefined} {...props}>
    {icon || iconOnly ? <TextBIcon aria-hidden="true" /> : null}
    {iconOnly ? null : label}
  </Toggle>
)
