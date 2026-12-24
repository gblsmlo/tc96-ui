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
  title: 'Patterns/Properties/PeopleProperty/Layouts',
})

/** Overlapping avatars and a count, in one trigger. */
export const Stack = meta.story({
  args: { value: ['person-1', 'person-2', 'person-3'] },
  render: (args) => <ComposedPeople {...args} display="stack" />,
})
