import { TrayIcon } from '@phosphor-icons/react'
import {
  ChatsPanel,
  ChatsPanelItem,
  ChatsPanelList,
  ChatsPanelSkeleton,
  CollectionToolbar,
  ViewSettings,
  ViewSettingsSection,
} from '@tc96/patterns'
import { ChatEmptyState } from '@tc96/patterns/chat/conversation/chat-states'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { MenuRadioGroup, MenuRadioItem } from '@tc96/primitives/menu'
import { useState } from 'react'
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
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Chats Panel/States',
})

/** The conversation open beside the panel. */
export const SelectedItem = meta.story({
  render: function Render(args) {
    const [selectedId, setSelectedId] = useState('marina')
    return (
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
              onClick={() => setSelectedId(chat.id)}
              preview={chat.lastMessage}
              selected={chat.id === selectedId}
              time={<time dateTime={chat.lastMessageAt}>{chat.time}</time>}
              unreadCount={chat.unreadCount}
              unreadLabel={unreadLabel(chat.unreadCount)}
            />
          ))}
        </ChatsPanelList>
      </ChatsPanel>
    )
  },
})

/** The conversations are on their way; the rows keep their place. */
export const Loading = meta.story({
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
      <ChatsPanelSkeleton label="Carregando conversas" />
    </ChatsPanel>
  ),
})

/** No channel has a conversation yet. */
export const Empty = meta.story({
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
      <ChatEmptyState
        description="As conversas dos seus canais aparecem aqui."
        icon={<TrayIcon aria-hidden="true" />}
        title="Nenhuma conversa"
      />
    </ChatsPanel>
  ),
})
