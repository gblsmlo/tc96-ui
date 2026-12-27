import type { Meta, StoryObj } from '@storybook/react-native'
import { Checkbox } from '../../components/checkbox'
import { List } from './list'
import { listArgs } from './list-fixtures'

const meta = {
  title: 'Patterns/List/Layouts',
  component: List,
  args: listArgs,
} satisfies Meta<typeof List>

export default meta

type Story = StoryObj<typeof meta>

/** When the title says everything. */
export const TitleOnly: Story = {
  args: { actions: null, description: null, icon: null },
}

/** When the person picks rows: the row starts with a checkbox. */
export const WithCheckbox: Story = {
  args: {
    actions: null,
    icon: null,
    leading: <Checkbox aria-label="Learn the chorus" />,
  },
}

/** When the texts are longer than the row. */
export const LongTexts: Story = {
  args: {
    description:
      'Repeat the first verse until the words come without reading, then move on to the chorus and the bridge of the song',
    title: 'Learn the whole song by heart before the end of the month',
  },
}
