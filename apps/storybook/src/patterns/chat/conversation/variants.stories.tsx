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
  title: 'Patterns/Chat/Conversation/Variants',
})

/** For a message still on its way out. */
export const DeliverySending = meta.story({ args: { delivery: 'sending' } })

/** For a message that left and reached no one yet. */
export const DeliverySent = meta.story({ args: { delivery: 'sent' } })

/** For a message that arrived and was not read. */
export const DeliveryDelivered = meta.story({ args: { delivery: 'delivered' } })

/** For a message that did not go out. */
export const DeliveryFailed = meta.story({ args: { delivery: 'failed' } })
