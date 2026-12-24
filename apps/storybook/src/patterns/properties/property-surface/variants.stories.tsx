import { PropertySurface } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  ComposedPropertySurface,
  propertySurfaceArgs,
  propertySurfaceArgTypes,
  PropertySurfaceCanvas,
  type PropertySurfaceControls,
} from './property-surface-fixtures'

const meta = preview.type<{ args: PropertySurfaceControls }>().meta({
  args: propertySurfaceArgs,
  argTypes: propertySurfaceArgTypes,
  component: metaComponent<PropertySurfaceControls>(PropertySurface),
  decorators: [PropertySurfaceCanvas],
  render: (args) => <ComposedPropertySurface {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PropertySurface/Variants',
})

/** The text with no fill, for a value inside a list or a form. */
export const Plain = meta.story({ args: { variant: 'plain' } })
