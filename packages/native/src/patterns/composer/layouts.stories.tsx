import type { Meta, StoryObj } from '@storybook/react-native'
import { attachButton, Draft } from './composer-fixtures'

const meta = {
  title: 'Patterns/Composer/Layouts',
  component: Draft,
} satisfies Meta<typeof Draft>

export default meta

type Story = StoryObj<typeof meta>

/** When the message can carry more than text. */
export const WithActions: Story = { args: { actions: attachButton } }

/** When the text is long: the field grows up to five lines, then scrolls. */
export const LongText: Story = {
  args: {
    value:
      'The chorus is ready and the second voice is almost there. I still have to fix the start of the bridge, since the first note comes in late, and then I will send you the whole take so that you can listen to it before we meet on Friday with the others.',
  },
}
