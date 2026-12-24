import { ChatsPanel } from '@tc96/patterns'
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
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Chats Panel/States',
})

/** The conversation open beside the panel. */
export const SelectedItem = meta.story({ args: { selected: true } })

/** The conversations are on their way; the rows keep their place. */
export const Loading = meta.story({ args: { content: 'loading' } })

/** No channel has a conversation yet. */
export const Empty = meta.story({ args: { content: 'empty' } })
