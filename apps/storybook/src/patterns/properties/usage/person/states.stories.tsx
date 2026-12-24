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
  title: 'Patterns/Properties/PersonProperty/States',
})

/** No one chosen yet; the placeholder stands in. */
export const Empty = meta.story({ args: { value: 'none' } })

/** The person with no list to open. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The list does not open. */
export const Disabled = meta.story({ args: { disabled: true } })
