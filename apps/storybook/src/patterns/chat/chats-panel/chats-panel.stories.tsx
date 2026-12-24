import {
  ChatsPanel,
  ChatsPanelItem,
  ChatsPanelItemSkeleton,
  ChatsPanelList,
  ChatsPanelSkeleton,
} from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  chatsPanelArgs,
  chatsPanelArgTypes,
  type ChatsPanelStoryArgs,
  ComposedChatsPanel,
} from './chats-panel-fixtures'

const meta = preview.type<{ args: ChatsPanelStoryArgs }>().meta({
  args: chatsPanelArgs,
  argTypes: chatsPanelArgTypes,
  component: metaComponent<ChatsPanelStoryArgs>(ChatsPanel),
  render: (args) => <ComposedChatsPanel {...args} />,
  subcomponents: {
    ChatsPanelItem,
    ChatsPanelItemSkeleton,
    ChatsPanelList,
    ChatsPanelSkeleton,
  },
  tags: ['autodocs'],
  title: 'Patterns/Chat/Chats Panel',
})

export const Default = meta.story()
