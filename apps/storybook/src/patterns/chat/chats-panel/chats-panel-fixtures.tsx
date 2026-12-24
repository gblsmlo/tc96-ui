import { TrayIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  ChatsPanel,
  ChatsPanelItem,
  ChatsPanelList,
  ChatsPanelSkeleton,
  type ChatsPanelVariant,
  CollectionToolbar,
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/patterns'
import { ChatEmptyState } from '@tc96/patterns/chat/conversation/chat-states'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { MenuRadioGroup, MenuRadioItem } from '@tc96/primitives/menu'
import type { IconModule } from '@thesvg/icons'
import instagram from '@thesvg/icons/instagram'
import messenger from '@thesvg/icons/messenger'
import whatsapp from '@thesvg/icons/whatsapp'
import {
  collectionToolbarPtBr,
  viewSettingsPtBr,
} from '../../../vocabulary/pt-br/patterns/collection.ts'

type Channel = 'instagram' | 'messenger' | 'whatsapp'

interface ChatSummary {
  channel: Channel
  id: string
  initials: string
  lastMessage: string
  lastMessageAt: string
  name: string
  photo?: string
  time: string
  unreadCount: number
}

const channels = { instagram, messenger, whatsapp } satisfies Record<
  Channel,
  IconModule
>

const portrait = (background: string, skin: string, clothes: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="${background}"/><circle cx="20" cy="16" r="7" fill="${skin}"/><path d="M6 40a14 13 0 0 1 28 0z" fill="${clothes}"/></svg>`,
  )}`

const chats: ChatSummary[] = [
  {
    channel: 'messenger',
    id: 'marina',
    initials: 'MC',
    lastMessage: 'Consegue me mandar a proposta até amanhã?',
    lastMessageAt: '2026-10-19T00:29',
    name: 'Marina Costa',
    photo: portrait('#c7d2fe', '#e0b48c', '#4338ca'),
    time: '00:29',
    unreadCount: 2,
  },
  {
    channel: 'messenger',
    id: 'diego',
    initials: 'DA',
    lastMessage: 'Tamo indo.',
    lastMessageAt: '2026-10-19T00:27',
    name: 'Diego Almeida',
    time: '00:27',
    unreadCount: 0,
  },
  {
    channel: 'whatsapp',
    id: 'luiza',
    initials: 'LF',
    lastMessage: 'Pagamento confirmado, obrigada!',
    lastMessageAt: '2026-10-18T21:40',
    name: 'Luiza Ferreira',
    photo: portrait('#fde68a', '#8d5a3b', '#b45309'),
    time: 'Ontem',
    unreadCount: 1,
  },
  {
    channel: 'instagram',
    id: 'paulo',
    initials: 'PN',
    lastMessage: 'Vi o post, ainda tem no tamanho M?',
    lastMessageAt: '2026-10-17T15:12',
    name: 'Paulo Nogueira',
    time: 'Sex',
    unreadCount: 0,
  },
  {
    channel: 'whatsapp',
    id: 'beatriz',
    initials: 'BL',
    lastMessage: 'Pode ser às 15h?',
    lastMessageAt: '2026-10-15T09:05',
    name: 'Beatriz Lima',
    time: '15/10',
    unreadCount: 0,
  },
]

const unreadLabel = (count: number) =>
  count === 1 ? '1 não lida' : `${count} não lidas`

function ChatAvatar({ chat }: Readonly<{ chat: ChatSummary }>) {
  return (
    <Avatar size="lg">
      {chat.photo ? <AvatarImage alt="" src={chat.photo} /> : null}
      <AvatarFallback>{chat.initials}</AvatarFallback>
    </Avatar>
  )
}

export interface ChatsPanelStoryArgs {
  actions: boolean
  channel: boolean
  content: 'empty' | 'list' | 'loading'
  preview: boolean
  selected: boolean
  time: boolean
  title: string
  variant: ChatsPanelVariant
}

export const chatsPanelArgs: ChatsPanelStoryArgs = {
  actions: true,
  channel: true,
  content: 'list',
  preview: true,
  selected: false,
  time: true,
  title: 'Chat',
  variant: 'plain',
}

export const chatsPanelArgTypes = {
  content: { control: 'inline-radio', options: ['list', 'loading', 'empty'] },
  variant: { control: 'inline-radio', options: ['plain', 'card', 'inset'] },
} as const

export const ListCanvas: Decorator = (Story) => (
  <ul className="w-96">
    <Story />
  </ul>
)

const SortActions = () => (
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
)

const NoChatsState = () => (
  <ChatEmptyState
    description="As conversas dos seus canais aparecem aqui."
    icon={<TrayIcon aria-hidden="true" />}
    title="Nenhuma conversa"
  />
)

type ItemParts = Pick<
  ChatsPanelStoryArgs,
  'channel' | 'preview' | 'selected' | 'time'
>

const ChatItems = ({ channel, preview, selected, time }: Readonly<ItemParts>) =>
  chats.map((chat, index) => (
    <ChatsPanelItem
      avatar={<ChatAvatar chat={chat} />}
      channel={channel ? channels[chat.channel] : undefined}
      key={chat.id}
      name={chat.name}
      preview={preview ? chat.lastMessage : undefined}
      selected={selected && index === 0}
      time={
        time ? (
          <time dateTime={chat.lastMessageAt}>{chat.time}</time>
        ) : undefined
      }
      unreadCount={chat.unreadCount}
      unreadLabel={unreadLabel(chat.unreadCount)}
    />
  ))

export const ComposedChatsPanel = ({
  actions,
  content,
  title,
  variant,
  ...parts
}: Readonly<ChatsPanelStoryArgs>) => (
  <ChatsPanel
    actions={actions ? <SortActions /> : undefined}
    className="h-[32rem] w-96"
    title={title}
    variant={variant}
  >
    {content === 'loading' ? (
      <ChatsPanelSkeleton label="Carregando conversas" />
    ) : content === 'empty' ? (
      <NoChatsState />
    ) : (
      <ChatsPanelList>
        <ChatItems {...parts} />
      </ChatsPanelList>
    )}
  </ChatsPanel>
)
