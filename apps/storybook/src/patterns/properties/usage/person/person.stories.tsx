import {
  AssignedProperty,
  AssignedPropertyBadge,
  PersonProperty,
  PersonPropertyBadge,
} from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  personArgs,
  personArgTypes,
  PersonCanvas,
  type PersonControls,
  ComposedPerson,
} from './person-fixtures'

const meta = preview.type<{ args: PersonControls }>().meta({
  args: personArgs,
  argTypes: personArgTypes,
  component: metaComponent<PersonControls>(PersonProperty),
  decorators: [PersonCanvas],
  render: (args) => <ComposedPerson {...args} />,
  subcomponents: {
    AssignedProperty,
    AssignedPropertyBadge,
    PersonPropertyBadge,
  },
  tags: ['autodocs'],
  title: 'Patterns/Properties/PersonProperty',
})

export const Default = meta.story()
