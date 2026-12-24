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
  title: 'Patterns/Chat/Chats Panel/Variants',
})

/** For a panel that stands apart from the page, header included. */
export const Card = meta.story({ args: { variant: 'card' } })

/** For a title that stays on the page, with only the conversations framed. */
export const Inset = meta.story({ args: { variant: 'inset' } })
