import { ChatsPanelItem, type ChatsPanelItemProps } from '@tc96/patterns'
import { expect, fn, userEvent } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import { ListCanvas } from './chats-panel-fixtures'

const meta = preview.type<{ args: ChatsPanelItemProps }>().meta({
  args: {
    avatar: <span>MC</span>,
    name: 'Marina Costa',
    onClick: fn(),
    preview: 'Consegue me mandar a proposta?',
    time: '00:29',
  },
  component: metaComponent<ChatsPanelItemProps>(ChatsPanelItem),
  decorators: [ListCanvas],
  render: (args) => <ChatsPanelItem {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Chats Panel/Behaviors',
})

export const ClickOnAnItemCallsOnClick = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Marina Costa/ }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})
