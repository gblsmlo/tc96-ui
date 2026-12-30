import { PropertySurface } from '@tc96/patterns'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import preview from '../../../../.storybook/preview'
import {
  PropertySurfaceCanvas,
  propertySurfaceControls,
} from './property-surface-fixtures'

const meta = preview.meta({
  args: {
    children: 'Em progresso',
  },
  argTypes: { children: { control: 'text' } },
  component: PropertySurface,
  decorators: [PropertySurfaceCanvas],
  parameters: { controls: propertySurfaceControls },
  render: (args) => (
    <PropertySurface {...args}>
      <propertyIcons.status aria-hidden className="size-4" />
      {args.children}
    </PropertySurface>
  ),
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PropertySurface/States',
})

/** No value yet; the text is a placeholder. */
export const Empty = meta.story({
  args: { children: 'Sem status', muted: true },
})
