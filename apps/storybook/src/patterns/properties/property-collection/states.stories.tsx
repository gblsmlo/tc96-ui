import { PropertyCollection } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  ComposedPropertyCollection,
  propertyCollectionArgs,
  propertyCollectionArgTypes,
  PropertyCollectionCanvas,
  type PropertyCollectionControls,
} from './property-collection-fixtures'

const meta = preview.type<{ args: PropertyCollectionControls }>().meta({
  args: propertyCollectionArgs,
  argTypes: propertyCollectionArgTypes,
  component: metaComponent<PropertyCollectionControls>(PropertyCollection),
  decorators: [PropertyCollectionCanvas],
  render: (args) => <ComposedPropertyCollection {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PropertyCollection/States',
})

/** One skeleton for each visible property, and no menu. */
export const Loading = meta.story({ args: { loading: true } })

/** The error message and the retry button in place of the values. */
export const Failed = meta.story({
  args: { error: true, onRetry: () => undefined },
})

/** The menu leaves; each property keeps its own editing. */
export const ReadOnly = meta.story({ args: { readOnly: true } })
