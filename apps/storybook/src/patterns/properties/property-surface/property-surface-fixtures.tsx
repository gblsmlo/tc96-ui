import type { ArgTypes, Decorator } from '@storybook/react-vite'
import { PropertySurface, type PropertyVariant } from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'

export interface PropertySurfaceControls {
  icon: boolean
  muted: boolean
  text: string
  variant: PropertyVariant
}

export const propertySurfaceArgs: PropertySurfaceControls = {
  icon: true,
  muted: false,
  text: 'Em progresso',
  variant: 'badge',
}

export const propertySurfaceArgTypes: Partial<
  ArgTypes<PropertySurfaceControls>
> = {
  icon: {
    control: 'boolean',
    description: 'Puts an icon before the text, inside `children`.',
  },
  muted: {
    control: 'boolean',
    description:
      'The `muted` of `PropertySurface`: marks the surface as holding no value.',
  },
  text: { control: 'text', description: 'The text inside `children`.' },
  variant: {
    control: 'inline-radio',
    description:
      'The `variant` of `PropertySurface`: `badge` fills it, `plain` does not.',
    options: ['badge', 'plain'] satisfies PropertyVariant[],
  },
}

export const ComposedPropertySurface = ({
  icon,
  text,
  ...props
}: Readonly<PropertySurfaceControls>) => (
  <PropertySurface {...props}>
    {icon && <propertyIcons.status aria-hidden className="size-4" />}
    {text}
  </PropertySurface>
)

export const PropertySurfaceCanvas: Decorator = (Story) => (
  <div className="flex items-start p-4">
    <Story />
  </div>
)
