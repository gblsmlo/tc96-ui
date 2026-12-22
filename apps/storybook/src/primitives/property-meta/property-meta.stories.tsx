import { PropertyMetaIcon } from '@tc96/primitives/property-meta'
import preview from '../../../.storybook/preview'
import {
  LabeledPropertyMetaIcon,
  propertyMeta,
} from './property-meta-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/PropertyMetaIcon',
  component: PropertyMetaIcon,
  tags: ['autodocs'],
  args: { meta: propertyMeta },
  render: (args) => <LabeledPropertyMetaIcon {...args} />,
})

export const Default = meta.story()
