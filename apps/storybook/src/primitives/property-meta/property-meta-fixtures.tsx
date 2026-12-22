import { FlagIcon } from '@phosphor-icons/react'
import {
  type PropertyMeta,
  PropertyMetaIcon,
  type PropertyMetaIconProps,
} from '@tc96/primitives/property-meta'

export const propertyMeta = {
  icon: FlagIcon,
  tone: 'neutral',
} satisfies PropertyMeta

export const LabeledPropertyMetaIcon = (props: PropertyMetaIconProps) => (
  <span className="flex items-center gap-2 text-sm">
    <PropertyMetaIcon {...props} />
    Priority
  </span>
)
