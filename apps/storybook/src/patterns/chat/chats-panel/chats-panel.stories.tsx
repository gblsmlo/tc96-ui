import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ChatsPanel,
  ChatsPanelItem,
  ChatsPanelItemSkeleton,
  ChatsPanelList,
  ChatsPanelSkeleton,
  CollectionToolbar,
  chatsPanelSkeletonWidths,
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { MenuRadioGroup, MenuRadioItem } from '@tc96/primitives/menu'
import { expect, fn, isInaccessible, userEvent, within } from 'storybook/test'
import { Slot } from '../../../test-utils/anatomy-slot'
import {
  type ChatsPanelControls,
  chatsPanelControlArgs,
  chatsPanelControlArgTypes,
} from './chats-panel-controls.ts'
import { ItemCanvas, SkeletonCanvas } from './chats-panel-frame.tsx'
import { ChatInbox } from './chats-panel-inbox.tsx'
import { ComposedChatsPanel, StandaloneList } from './chats-panel-layouts.tsx'
import { LeadQualificationScreen } from './chats-panel-lead-qualification.tsx'
import { ChatAvatar, channels, chats, unreadLabel } from './fixtures/chats'
import {
  collectionToolbarPtBr,
  viewSettingsPtBr,
} from '../../../vocabulary/pt-br/patterns/collection.ts'

const meta = {
  args: chatsPanelControlArgs,
  argTypes: chatsPanelControlArgTypes,
  component: ChatsPanel,
  render: (args) => <ComposedChatsPanel {...args} />,
  subcomponents: {
    ChatsPanelItem,
    ChatsPanelItemSkeleton,
    ChatsPanelList,
    ChatsPanelSkeleton,
  },
  title: 'Patterns/Chat/Chats Panel',
} satisfies Meta<ChatsPanelControls>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { source: { inlineLimit: 400 } } },
  render: () => (
    <ChatsPanel
      actions={
        <CollectionToolbar
          {...collectionToolbarPtBr}
          aria-label="Ajustes das conversas"
          right={
            <ViewSettings {...viewSettingsPtBr} onClearFilters={() => {}}>
              <ViewSettingsSection label="Ordenação">
                <MenuRadioGroup defaultValue="recent">
                  <MenuRadioItem value="recent">Mais recentes</MenuRadioItem>
                  <MenuRadioItem value="name">Nome</MenuRadioItem>
                </MenuRadioGroup>
              </ViewSettingsSection>
            </ViewSettings>
          }
        />
      }
      className="h-[32rem] w-96"
      title="Chat"
      variant="plain"
    >
      <ChatsPanelList>
        {chats.map((chat) => (
          <ChatsPanelItem
            avatar={<ChatAvatar chat={chat} />}
            channel={channels[chat.channel]}
            key={chat.id}
            name={chat.name}
            preview={chat.lastMessage}
            time={<time dateTime={chat.lastMessageAt}>{chat.time}</time>}
            unreadCount={chat.unreadCount}
            unreadLabel={unreadLabel(chat.unreadCount)}
          />
        ))}
      </ChatsPanelList>
    </ChatsPanel>
  ),
}

export const Card: Story = { args: { variant: 'card' } }

export const Inset: Story = { args: { variant: 'inset' } }

export const SelectedItem: Story = { args: { selected: true } }

export const Loading: Story = { args: { content: 'loading' } }

export const Empty: Story = { args: { content: 'empty' } }

export const WithoutActions: Story = { args: { actions: false } }

export const NameAndAvatarOnly: Story = {
  args: { channel: false, preview: false, time: false },
}

export const ItemsAsLinks: Story = { args: { itemElement: 'link' } }

export const ListWithoutPanel: Story = {
  render: () => <StandaloneList />,
}

const AvatarSlot = () => (
  <span className="flex size-10 items-center justify-center rounded-full border border-dashed text-muted-foreground text-xs">
    avatar
  </span>
)

export const Anatomy: Story = {
  render: () => (
    <ChatsPanel
      actions={<Slot name="actions" />}
      className="h-72 w-96"
      title={<Slot name="title" />}
      variant="card"
    >
      <ChatsPanelList>
        <ChatsPanelItem
          avatar={<AvatarSlot />}
          channel={channels.messenger}
          name={<Slot name="name" />}
          preview={<Slot name="preview" />}
          time={<Slot name="time" />}
          unreadCount={2}
          unreadLabel="2 unread"
        />
        <ChatsPanelItem
          avatar={<AvatarSlot />}
          name={<Slot name="ChatsPanelItem" />}
          preview={<Slot name="preview" />}
          time={<Slot name="time" />}
        />
      </ChatsPanelList>
    </ChatsPanel>
  ),
  tags: ['!dev', '!autodocs'],
}

export const SkeletonAnatomy: Story = {
  render: () => (
    <ChatsPanel
      actions={<Slot name="actions" />}
      className="h-72 w-96"
      title={<Slot name="title" />}
      variant="card"
    >
      <ChatsPanelSkeleton count={3} label="ChatsPanelSkeleton" />
    </ChatsPanel>
  ),
  tags: ['!dev', '!autodocs'],
}

const messenger = channels.messenger

const panel = (canvasElement: HTMLElement, name = 'Chat') =>
  within(canvasElement).getByRole('region', { name })

const part = (scope: HTMLElement, slot: string) =>
  scope.querySelector<HTMLElement>(`[data-slot="${slot}"]`)

const trigger = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: /^Marina Costa/ })

const item = (canvasElement: HTMLElement) =>
  trigger(canvasElement).closest('li') as HTMLElement

const skeletonRows = (canvasElement: HTMLElement) =>
  Array.from(
    canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="chats-panel-item-skeleton"]',
    ),
  )

const skeletonWidths = (row: HTMLElement) =>
  Array.from(row.querySelectorAll('[data-width]')).map((line) =>
    line.getAttribute('data-width'),
  )

const itemArgs = {
  avatar: <span>MC</span>,
  channel: messenger,
  name: 'Marina Costa',
  preview: 'Consegue me mandar a proposta?',
  time: '00:29',
}

export const SectionNamedByTitle: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedChatsPanel {...chatsPanelControlArgs} />,
  play: async ({ canvasElement }) => {
    const root = panel(canvasElement)
    await expect(root.tagName).toBe('SECTION')
    await expect(root).toHaveAttribute('data-slot', 'chats-panel')
    await expect(root).toHaveAttribute('data-variant', 'plain')
    await expect(
      within(root).getByRole('heading', { level: 2, name: 'Chat' }),
    ).toBeVisible()
  },
}

export const ListNamedByTitle: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedChatsPanel {...chatsPanelControlArgs} />,
  play: async ({ canvasElement }) => {
    const list = within(panel(canvasElement)).getByRole('list', {
      name: 'Chat',
    })
    await expect(list.tagName).toBe('UL')
    await expect(within(list).getAllByRole('listitem')).toHaveLength(
      chats.length,
    )
  },
}

export const PlainRendersNoCard: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedChatsPanel {...chatsPanelControlArgs} />,
  play: async ({ canvasElement }) => {
    await expect(part(panel(canvasElement), 'card')).toBeNull()
  },
}

export const CardWrapsHeaderAndBody: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedChatsPanel {...chatsPanelControlArgs} variant="card" />
  ),
  play: async ({ canvasElement }) => {
    const root = panel(canvasElement)
    const card = part(root, 'card')
    await expect(card?.parentElement).toBe(root)
    await expect(card).toContainElement(part(root, 'chats-panel-header'))
    await expect(card).toContainElement(part(root, 'chats-panel-body'))
  },
}

export const InsetWrapsOnlyBody: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedChatsPanel {...chatsPanelControlArgs} variant="inset" />
  ),
  play: async ({ canvasElement }) => {
    const root = panel(canvasElement)
    const card = part(root, 'card')
    const header = part(root, 'chats-panel-header')
    await expect(header?.parentElement).toBe(root)
    await expect(card).not.toContainElement(header)
    await expect(card).toContainElement(part(root, 'chats-panel-body'))
    await expect(card).toContainElement(
      within(root).getByRole('list', { name: 'Chat' }),
    )
  },
}

export const ActionsBesideTitle: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedChatsPanel {...chatsPanelControlArgs} />,
  play: async ({ canvasElement }) => {
    const root = panel(canvasElement)
    const actions = part(root, 'chats-panel-actions')
    await expect(
      within(actions as HTMLElement).getByRole('button', { name: 'Exibição' }),
    ).toBeVisible()
    await expect(part(root, 'chats-panel-header')).toContainElement(actions)
    await expect(root.querySelector('h2')).not.toContainElement(actions)
  },
}

export const ActionsOmittedWithoutProp: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedChatsPanel {...chatsPanelControlArgs} actions={false} />
  ),
  play: async ({ canvasElement }) => {
    await expect(part(panel(canvasElement), 'chats-panel-actions')).toBeNull()
  },
}

export const LargeItemAvatar: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedChatsPanel {...chatsPanelControlArgs} />,
  play: async ({ canvasElement }) => {
    const avatar = part(panel(canvasElement), 'avatar')
    await expect(avatar?.getBoundingClientRect().width).toBe(40)
  },
}

export const PanelKeepsTheAvatarSize: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ChatsPanel className="h-[32rem] w-96" title="Chat">
      <ChatsPanelList>
        <ChatsPanelItem
          avatar={
            <Avatar>
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
          }
          name="Marina Costa"
        />
      </ChatsPanelList>
    </ChatsPanel>
  ),
  play: async ({ canvasElement }) => {
    const avatar = part(panel(canvasElement), 'avatar')
    await expect(avatar?.getBoundingClientRect().width).toBe(32)
  },
}

export const BodyRendersAnyChildren: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedChatsPanel {...chatsPanelControlArgs} content="empty" />
  ),
  play: async ({ canvasElement }) => {
    const root = panel(canvasElement)
    const empty = within(root).getByText('Nenhuma conversa')
    await expect(empty).toBeVisible()
    await expect(part(root, 'chats-panel-body')).toContainElement(empty)
    await expect(within(root).queryByRole('list')).toBeNull()
  },
}

export const ButtonNamedByItsParts: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ItemCanvas],
  render: () => <ChatsPanelItem {...itemArgs} />,
  play: async ({ canvasElement }) => {
    await expect(item(canvasElement)).toHaveAttribute(
      'data-slot',
      'chats-panel-item',
    )
    await expect(trigger(canvasElement)).toHaveAttribute('type', 'button')
    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Marina Costa Messenger 00:29 Consegue me mandar a proposta?',
      }),
    ).toBe(trigger(canvasElement))
  },
}

export const AvatarSlotHidden: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ItemCanvas],
  render: () => (
    <ChatsPanelItem {...itemArgs} unreadCount={2} unreadLabel="2 não lidas" />
  ),
  play: async ({ canvasElement }) => {
    const slot = part(item(canvasElement), 'chats-panel-item-avatar')
    await expect(slot).toHaveAttribute('aria-hidden', 'true')
    await expect(isInaccessible(slot as HTMLElement)).toBe(true)
    await expect(part(slot as HTMLElement, 'badge')).toHaveTextContent('2')
    await expect(
      part(slot as HTMLElement, 'chats-panel-item-channel'),
    ).not.toBeNull()
  },
}

export const ChannelSvgAsImage: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ItemCanvas],
  render: () => <ChatsPanelItem {...itemArgs} />,
  play: async ({ canvasElement }) => {
    const mark = part(item(canvasElement), 'chats-panel-item-channel')
    await expect(mark?.tagName).toBe('IMG')
    await expect(mark).toHaveAttribute('alt', '')
    await expect(mark).toHaveAttribute(
      'src',
      `data:image/svg+xml;charset=utf-8,${encodeURIComponent(messenger.svg)}`,
    )
  },
}

export const ChannelLabelOverIconTitle: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ItemCanvas],
  render: () => (
    <ChatsPanelItem {...itemArgs} channelLabel="Facebook Messenger" />
  ),
  play: async ({ canvasElement }) => {
    await expect(trigger(canvasElement)).toHaveAccessibleName(
      'Marina Costa Facebook Messenger 00:29 Consegue me mandar a proposta?',
    )
  },
}

export const UnreadSpokenAndInked: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ItemCanvas],
  render: () => (
    <ChatsPanelItem {...itemArgs} unreadCount={2} unreadLabel="2 não lidas" />
  ),
  play: async ({ canvasElement }) => {
    await expect(item(canvasElement)).toHaveAttribute('data-unread', 'true')
    await expect(trigger(canvasElement)).toHaveAccessibleName(
      'Marina Costa Messenger, 2 não lidas 00:29 Consegue me mandar a proposta?',
    )
    await expect(
      part(item(canvasElement), 'chats-panel-item-preview')?.className,
    ).toContain('text-foreground')
  },
}

export const ZeroUnreadDropsBadgeAndLabel: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ItemCanvas],
  render: () => (
    <ChatsPanelItem {...itemArgs} unreadCount={0} unreadLabel="0 não lidas" />
  ),
  play: async ({ canvasElement }) => {
    await expect(item(canvasElement)).not.toHaveAttribute('data-unread')
    await expect(part(item(canvasElement), 'badge')).toBeNull()
    await expect(trigger(canvasElement).textContent).not.toContain('não lidas')
    await expect(
      part(item(canvasElement), 'chats-panel-item-preview')?.className,
    ).toContain('text-muted-foreground')
  },
}

export const SelectedSetsAriaCurrent: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedChatsPanel {...chatsPanelControlArgs} selected variant="card" />
  ),
  play: async ({ canvasElement }) => {
    const list = within(panel(canvasElement)).getByRole('list', {
      name: 'Chat',
    })
    const current = within(list).getByRole('button', { current: true })
    await expect(current).toHaveAttribute('aria-current', 'true')
    await expect(current).toHaveAccessibleName(/^Marina Costa/)
    await expect(
      within(list)
        .getAllByRole('button')
        .filter((row) => row.hasAttribute('aria-current')),
    ).toEqual([current])
  },
}

export const UnselectedHasNoAriaCurrent: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ItemCanvas],
  render: () => <ChatsPanelItem avatar={null} name="Marina Costa" />,
  play: async ({ canvasElement }) => {
    await expect(trigger(canvasElement)).not.toHaveAttribute('aria-current')
  },
}

export const OmitsUnpassedParts: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ItemCanvas],
  render: () => <ChatsPanelItem avatar={null} name="Marina Costa" />,
  play: async ({ canvasElement }) => {
    const listItem = item(canvasElement)
    await expect(trigger(canvasElement).textContent).toBe('Marina Costa')
    await expect(part(listItem, 'chats-panel-item-channel')).toBeNull()
    await expect(part(listItem, 'chats-panel-item-time')).toBeNull()
    await expect(part(listItem, 'chats-panel-item-preview')).toBeNull()
  },
}

export const ClickCallsOnClick: StoryObj<{ onClick: () => void }> = {
  args: { onClick: fn() },
  tags: ['!dev', '!autodocs'],
  decorators: [ItemCanvas],
  render: ({ onClick }) => <ChatsPanelItem {...itemArgs} onClick={onClick} />,
  play: async ({ args, canvasElement }) => {
    await userEvent.click(trigger(canvasElement))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const RenderAsLink: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [ItemCanvas],
  render: () => (
    <ChatsPanelItem
      avatar={null}
      name="Marina Costa"
      render={(props) => <a {...props} href="#chats-marina" />}
      selected
    />
  ),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', {
      name: 'Marina Costa',
    })
    await expect(link).toHaveAttribute('href', '#chats-marina')
    await expect(link).not.toHaveAttribute('type')
    await expect(link).toHaveAttribute('aria-current', 'true')
  },
}

export const SkeletonIsBusyStatus: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SkeletonCanvas],
  render: () => <ChatsPanelSkeleton label="Carregando conversas" />,
  play: async ({ canvasElement }) => {
    const status = within(canvasElement).getByRole('status', {
      name: 'Carregando conversas',
    })
    await expect(status.tagName).toBe('OUTPUT')
    await expect(status).toHaveAttribute('aria-busy', 'true')
    await expect(status).toHaveAttribute('data-slot', 'chats-panel-skeleton')
  },
}

export const SixHiddenRowsCyclingWidths: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SkeletonCanvas],
  render: () => <ChatsPanelSkeleton label="Carregando conversas" />,
  play: async ({ canvasElement }) => {
    const rows = skeletonRows(canvasElement)
    await expect(rows).toHaveLength(6)
    for (const row of rows) {
      await expect(isInaccessible(row)).toBe(true)
    }
    await expect(rows.map(skeletonWidths)).toEqual([
      ['md', 'xl'],
      ['lg', 'lg'],
      ['sm', 'xl'],
      ['md', 'md'],
      ['md', 'xl'],
      ['lg', 'lg'],
    ])
  },
}

export const CountRows: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SkeletonCanvas],
  render: () => <ChatsPanelSkeleton count={2} label="Carregando conversas" />,
  play: async ({ canvasElement }) => {
    await expect(skeletonRows(canvasElement)).toHaveLength(2)
  },
}

export const NegativeCountRendersNoRows: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SkeletonCanvas],
  render: () => <ChatsPanelSkeleton count={-1} label="Carregando conversas" />,
  play: async ({ canvasElement }) => {
    await expect(skeletonRows(canvasElement)).toHaveLength(0)
  },
}

export const SkeletonSharesItemRowBox: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SkeletonCanvas],
  render: () => (
    <div className="flex flex-col">
      <ChatsPanelItemSkeleton />
      <ul>
        <ChatsPanelItem
          avatar={<span className="block size-10" />}
          name="Marina Costa"
          preview="Consegue me mandar a proposta?"
          time="00:29"
        />
      </ul>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [row] = skeletonRows(canvasElement)
    const button = trigger(canvasElement)
    const itemClasses = button.className.split(' ')
    await expect(
      row?.className.split(' ').every((name) => itemClasses.includes(name)),
    ).toBe(true)
    await expect(row?.getBoundingClientRect().height).toBe(
      button.getBoundingClientRect().height,
    )
    const avatar = row?.querySelector('[data-slot="skeleton"]')
    await expect(avatar?.className).toContain('rounded-full')
    await expect(avatar?.getBoundingClientRect().width).toBe(40)
    await expect(avatar?.getBoundingClientRect().height).toBe(40)
  },
}

export const OneWidthClassPerSize: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SkeletonCanvas],
  render: () => (
    <div className="flex flex-col">
      {chatsPanelSkeletonWidths.map((width) => (
        <ChatsPanelItemSkeleton key={width} nameWidth={width} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      skeletonRows(canvasElement).map(
        (row) =>
          row.querySelector('[data-width]')?.className.match(/\bw-\d+/)?.[0],
      ),
    ).toEqual(['w-16', 'w-24', 'w-32', 'w-44'])
  },
}

export const Inbox: Story = {
  tags: ['!autodocs'],
  render: () => <ChatInbox />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { current: true }),
    ).toHaveAccessibleName(/^Marina Costa/)
  },
}

export const InboxNoMatchingFilters: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ChatInbox defaultChannel="instagram" defaultReadStatus="unread" />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Nenhuma conversa encontrada')).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Exibição (2)' }),
    ).toBeVisible()
  },
}

export const InboxWithoutConversations: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ChatInbox chats={[]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Nenhuma conversa')).toBeVisible()
    await expect(canvas.queryByRole('list')).toBeNull()
  },
}

export const InboxLoading: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ChatInbox loading />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('status', { name: 'Carregando conversas' }),
    ).toHaveAttribute('aria-busy', 'true')
    await expect(canvas.queryByRole('list')).toBeNull()
  },
}

export const LeadQualification: Story = {
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  render: () => <LeadQualificationScreen />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('list', { name: 'Conversas' })).toBeVisible()
    await expect(
      canvas.getByRole('log', { name: 'Mensagens com Renata Sousa' }),
    ).toBeVisible()
  },
}

export const LeadOutsideWindow: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: { layout: 'fullscreen' },
  render: () => <LeadQualificationScreen defaultSelectedLeadId="paulo" />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByText('Janela encerrada'),
    ).toBeVisible()
  },
}

export const LeadNoConversationOpen: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: { layout: 'fullscreen' },
  render: () => <LeadQualificationScreen defaultSelectedLeadId={null} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Nenhuma conversa aberta')).toBeVisible()
    await expect(canvas.queryByRole('complementary')).toBeNull()
  },
}
