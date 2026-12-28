import type { Meta, StoryObj } from '@storybook/react-native'
import { Conversation } from './chat-fixtures'

const meta = {
  title: 'Patterns/Chat',
  component: Conversation,
  parameters: { noSafeArea: true, storybookUIVisibility: 'hidden' },
} satisfies Meta<typeof Conversation>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
