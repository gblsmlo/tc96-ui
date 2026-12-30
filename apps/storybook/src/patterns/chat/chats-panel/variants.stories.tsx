import {
  ChatsPanel,
  ChatsPanelItem,
  ChatsPanelList,
  CollectionToolbar,
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { MenuRadioGroup, MenuRadioItem } from '@tc96/primitives/menu'
import preview from '../../../../.storybook/preview'
import {
  channels,
  chats,
  chatsPanelControls,
  unreadLabel,
} from './chats-panel-fixtures'

const meta = preview.meta({
  args: { title: 'Chat' },
  component: ChatsPanel,
  parameters: { controls: chatsPanelControls },
  render: (args) => (
    <ChatsPanel
      {...args}
      actions={
        <CollectionToolbar
          aria-label="Ajustes das conversas"
          right={
            <ViewSettings
              clearLabel="Limpar filtros"
              label="Exibição"
              onClearFilters={() => undefined}
              resetLabel="Redefinir"
              savePreferenceLabel="Salvar preferência"
            >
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
    >
      <ChatsPanelList>
        {chats.map((chat) => (
          <ChatsPanelItem
            avatar={
              <Avatar size="lg">
                {chat.photo ? <AvatarImage alt="" src={chat.photo} /> : null}
                <AvatarFallback>{chat.initials}</AvatarFallback>
              </Avatar>
            }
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
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Chats Panel/Variants',
})

/** For a panel that stands apart from the page, header included. */
export const Card = meta.story({ args: { variant: 'card' } })

/** For a title that stays on the page, with only the conversations framed. */
export const Inset = meta.story({ args: { variant: 'inset' } })
