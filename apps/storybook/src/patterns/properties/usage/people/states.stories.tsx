import { PeopleProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  peopleArgs,
  peopleArgTypes,
  PeopleCanvas,
  type PeopleControls,
  ComposedPeople,
} from './people-fixtures'

const meta = preview.type<{ args: PeopleControls }>().meta({
  args: peopleArgs,
  argTypes: peopleArgTypes,
  component: metaComponent<PeopleControls>(PeopleProperty),
  decorators: [PeopleCanvas],
  render: (args) => <ComposedPeople {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PeopleProperty/States',
})

/** No one added yet; the add button carries the placeholder. */
export const Empty = meta.story({ args: { value: [] } })

/** The people with no way to add or remove. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The add and remove buttons are off. */
export const Disabled = meta.story({ args: { disabled: true } })
