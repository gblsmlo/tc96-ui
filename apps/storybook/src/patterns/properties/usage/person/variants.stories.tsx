import { PersonProperty } from '@tc96/patterns'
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
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PersonProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
