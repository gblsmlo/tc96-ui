import { ChatConversation } from '@tc96/patterns/chat/conversation/chat-conversation'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  DeletedMessage,
  LongMessage,
  Members,
  MessageFrame,
  ReplyToAMessage,
  SentMessageInfo,
} from './conversation-fixtures'

const meta = preview.meta({
  component: metaComponent(ChatConversation),
  decorators: [MessageFrame],
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Conversation/Compositions',
})

/** For a message that answers another; the quote leads back to it. */
export const MessageWithReply = meta.story({
  render: () => <ReplyToAMessage />,
})

/** For a text too long to read in the flow, cut until the person asks for the rest. */
export const MessageWithLongText = meta.story({ render: () => <LongMessage /> })

/** For content with no bubble, such as the mark of a deleted message. */
export const MessageWithoutBubble = meta.story({
  render: () => <DeletedMessage />,
})

/** For who received and who read one sent message. */
export const MessageInfo = meta.story({ render: () => <SentMessageInfo /> })

/** For the people of the conversation, each with what can be done about them. */
export const MemberList = meta.story({ render: () => <Members /> })
