import type { Meta, StoryObj } from '@storybook/react-native'
import { Text } from './text'
import { HeadingHierarchy, paragraph } from './text-fixtures'

const meta = {
  title: 'Primitives/Text/Layouts',
  component: Text,
  args: { children: paragraph },
} satisfies Meta<typeof Text>

export default meta

type Story = StoryObj<typeof meta>

/** For a short line in a centered block. */
export const CenteredText: Story = { args: { align: 'center' } }

/** When the text hugs the end of the writing direction. */
export const TextAtEnd: Story = { args: { align: 'end' } }

/** When a long line has to stay on one line. */
export const TruncatedLine: Story = { args: { truncate: true } }

/** When a page needs levels of titles over its body text. */
export const HeadingLevels: Story = {
  render: () => <HeadingHierarchy />,
}
