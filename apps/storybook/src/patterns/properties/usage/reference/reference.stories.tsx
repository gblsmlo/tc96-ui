import { ReferenceProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  referenceArgs,
  referenceArgTypes,
  ReferenceCanvas,
  type ReferenceControls,
  ComposedReference,
} from './reference-fixtures'

const meta = preview.type<{ args: ReferenceControls }>().meta({
  args: referenceArgs,
  argTypes: referenceArgTypes,
  component: metaComponent<ReferenceControls>(ReferenceProperty),
  decorators: [ReferenceCanvas],
  render: (args) => <ComposedReference {...args} />,
  tags: ['autodocs'],
  title: 'Patterns/Properties/ReferenceProperty',
})

export const Default = meta.story()
