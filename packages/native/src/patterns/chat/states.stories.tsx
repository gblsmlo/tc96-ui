import type { Meta, StoryObj } from '@storybook/react-native'
import { Conversation } from './chat-fixtures'

const meta = {
  title: 'Patterns/Chat/States',
  component: Conversation,
  parameters: { noSafeArea: true, storybookUIVisibility: 'hidden' },
} satisfies Meta<typeof Conversation>

export default meta

type Story = StoryObj<typeof meta>

/** When the conversation has no message. */
export const Empty: Story = { args: { messages: [] } }

/** When the other person is writing. */
export const Typing: Story = { args: { typing: true } }

/** When there is no connection: the bar stays over the messages. */
export const Offline: Story = { args: { offline: true } }
