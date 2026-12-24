import { ChatConversation } from '@tc96/patterns/chat/conversation/chat-conversation'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  ComposedConversation,
  conversationArgs,
  conversationArgTypes,
  ConversationFrame,
  type ConversationStoryArgs,
} from './conversation-fixtures'

const meta = preview.type<{ args: ConversationStoryArgs }>().meta({
  args: conversationArgs,
  argTypes: conversationArgTypes,
  component: metaComponent<ConversationStoryArgs>(ChatConversation),
  decorators: [ConversationFrame],
  render: (args) => <ComposedConversation {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Conversation/States',
})

/** The history is on its way. */
export const Loading = meta.story({ args: { content: 'loading' } })

/** The person has not joined yet, and can do it from here. */
export const Empty = meta.story({ args: { content: 'empty' } })

/** The history did not load, and can be asked for again. */
export const Failed = meta.story({ args: { content: 'failed' } })

/** The person lost access; there is nothing to do here. */
export const NoPermission = meta.story({ args: { content: 'no-permission' } })
