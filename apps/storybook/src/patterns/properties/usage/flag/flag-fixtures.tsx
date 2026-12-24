import { HandIcon, RobotIcon } from '@phosphor-icons/react'
import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import { FlagProperty, type PropertyVariant } from '@tc96/patterns'

const flagVariants = ['badge', 'plain'] as const

export interface FlagControls {
  active: boolean
  ariaLabel: string
  icon: boolean
  inactiveLabel: string
  label: string
  showInactive: boolean
  variant: PropertyVariant
}

export const flagArgs: FlagControls = {
  active: true,
  ariaLabel: 'Modo de execução',
  icon: true,
  inactiveLabel: 'Manual',
  label: 'Automático',
  showInactive: true,
  variant: 'badge',
}

export const flagArgTypes: Partial<ArgTypes<FlagControls>> = {
  active: {
    control: 'boolean',
    description: 'The `active` of `FlagProperty`.',
  },
  ariaLabel: {
    control: 'text',
    description:
      'The `ariaLabel` of `FlagProperty`, prefixed to the label in the accessible name; empty leaves the flag unnamed.',
  },
  icon: {
    control: 'boolean',
    description: 'Passes `activeIcon` and `inactiveIcon`.',
  },
  inactiveLabel: {
    control: 'text',
    description:
      'The `inactiveLabel` of `FlagProperty`; empty falls back to `label`.',
  },
  label: {
    control: 'text',
    description: 'The `label` of `FlagProperty`, shown while active.',
  },
  showInactive: {
    control: 'boolean',
    description:
      'The `showInactive` of `FlagProperty` (`false` by default; on here so turning `active` off shows the inactive flag). Acts only while `active` is off.',
  },
  variant: {
    control: 'inline-radio',
    description: 'The `variant` of `FlagProperty`.',
    options: flagVariants,
  },
}

export const ComposedFlag = ({
  active,
  ariaLabel,
  icon,
  inactiveLabel,
  label,
  showInactive,
  variant,
}: Readonly<FlagControls>) => (
  <FlagProperty
    active={active}
    activeIcon={icon ? RobotIcon : undefined}
    ariaLabel={ariaLabel || undefined}
    inactiveIcon={icon ? HandIcon : undefined}
    inactiveLabel={inactiveLabel || undefined}
    label={label}
    showInactive={showInactive}
    variant={variant}
  />
)

export const FlagCanvas: Decorator = (Story) => (
  <div className="p-4">
    <Story />
  </div>
)
