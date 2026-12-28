import { TagIcon, XIcon } from '@phosphor-icons/react'
import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import {
  IconLabelProperty,
  type IconLabelPropertyProps,
  type PropertyVariant,
} from '@tc96/patterns'

const iconLabelElements = ['span', 'button', 'link'] as const

type IconLabelElement = (typeof iconLabelElements)[number]

const iconLabelTrailingVisibilities = ['always', 'hover'] as const

type IconLabelTrailingVisibility =
  (typeof iconLabelTrailingVisibilities)[number]

const propertyVariants = ['badge', 'plain'] as const

export interface IconLabelControls {
  ariaLabel: string
  element: IconLabelElement
  icon: boolean
  label: string
  leading: boolean
  muted: boolean
  trailing: boolean
  trailingVisibility?: IconLabelTrailingVisibility
  variant: PropertyVariant
}

export const iconLabelArgs: IconLabelControls = {
  ariaLabel: 'Origem',
  element: 'span',
  icon: true,
  label: 'Manual',
  leading: false,
  muted: false,
  trailing: false,
  variant: 'badge',
}

export const iconLabelArgTypes: Partial<ArgTypes<IconLabelControls>> = {
  ariaLabel: {
    control: 'text',
    description:
      'The `ariaLabel` of `IconLabelProperty`, prefixed to the label in the accessible name; empty leaves the surface unnamed.',
  },
  element: {
    control: 'inline-radio',
    description:
      'The element of the surface through `render`: a `span`, a `button` or a link. `trailing` shows only with `span`.',
    options: iconLabelElements,
  },
  icon: {
    control: 'boolean',
    description: 'Passes an `icon` before the label.',
  },
  label: {
    control: 'text',
    description: 'The `label` of `IconLabelProperty`.',
  },
  leading: {
    control: 'boolean',
    description: 'Passes a colored dot as `leading`, before the icon.',
  },
  muted: {
    control: 'boolean',
    description: 'The `muted` of `IconLabelProperty`: the empty look.',
  },
  trailing: {
    control: 'boolean',
    description:
      'Passes a remove button as `trailing`, after the label. Shows only with the `span` element.',
  },
  trailingVisibility: {
    control: 'inline-radio',
    description:
      'The `trailingVisibility` of `IconLabelProperty`; acts only with `trailing`. Unset, it is `hover` on `plain` and `always` on `badge`.',
    options: iconLabelTrailingVisibilities,
  },
  variant: {
    control: 'inline-radio',
    description: 'The `variant` of `IconLabelProperty`.',
    options: propertyVariants,
  },
}

interface ComposedIconLabelProps extends IconLabelControls {
  onRemove?: () => void
}

const renderFor = (
  element: IconLabelElement,
): IconLabelPropertyProps['render'] => {
  if (element === 'button')
    return (props) => <button {...props} type="button" />
  if (element === 'link') return (props) => <a {...props} href="#origin" />
  return undefined
}

export const ComposedIconLabel = ({
  ariaLabel,
  element,
  icon,
  label,
  leading,
  muted,
  onRemove,
  trailing,
  trailingVisibility,
  variant,
}: Readonly<ComposedIconLabelProps>) => (
  <IconLabelProperty
    ariaLabel={ariaLabel || undefined}
    icon={icon ? TagIcon : undefined}
    label={label}
    leading={
      leading ? (
        <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
      ) : undefined
    }
    muted={muted}
    render={renderFor(element)}
    trailing={
      trailing && element === 'span' ? (
        <button
          aria-label={`Remover ${label}`}
          className="flex size-5 items-center justify-center rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          onClick={onRemove}
          type="button"
        >
          <XIcon aria-hidden="true" className="size-3" />
        </button>
      ) : undefined
    }
    trailingVisibility={trailingVisibility}
    variant={variant}
  />
)

export const IconLabelCanvas: Decorator = (Story) => (
  <div className="p-4">
    <Story />
  </div>
)
