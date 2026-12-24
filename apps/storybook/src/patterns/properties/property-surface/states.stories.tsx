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
  title: 'Patterns/Properties/PropertySurface/States',
})

/** No value yet; the text is a placeholder. */
export const Empty = meta.story({ args: { muted: true, text: 'Sem status' } })
