import { PropertyCollection, RecordPropertyValue } from '@tc96/patterns'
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
  subcomponents: { RecordPropertyValue },
  tags: ['autodocs'],
  title: 'Patterns/Properties/PropertyCollection',
})

export const Default = meta.story()
