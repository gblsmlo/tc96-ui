'use client'

import { ChatsIcon, NotePencilIcon } from '@phosphor-icons/react'
import { PageFrame } from '@tc96/patterns/page/composition/page-frame/page-frame'
import { SidePanel } from '@tc96/patterns/side-panel/components/side-panel'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import {
  Sheet,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@tc96/primitives/sheet'
import { Stack } from '@tc96/primitives/stack'
import { type ReactElement, useId, useState } from 'react'
import { ChatThread } from '../shared/chat-thread'
import { ChatConversation2Chats } from './chat-conversation-2-chats'
import { defaultChatConversation2Labels } from './labels'
import type { ChatConversation2Props } from './types'

/** Copilot conversation with the other conversations of the person beside it, pinned first and the others grouped by date, folder or status. A page for the content of an app shell: the panel sits beside the thread and the person changes its width, and when the space is narrow a button above the thread opens it in a sheet. Controlled: the app owns the conversations, the open one and its messages, and navigates by the links of the panel. */
export function ChatConversation2({
  activeChatId,
  chatActions,
  chats,
  chatsError,
  chatsPending,
  labels: labelsOverride,
  onChatAction,
  onChatsRetry,
  folders,
  groupBy,
  links,
  newChat,
  onGroupByChange,
  onNewChat,
  onPanelSizeChange,
  onPinChange,
  panelSize = 288,
  renderLink,
  statuses,
  timeZone,
  today,
  ...thread
}: Readonly<ChatConversation2Props>): ReactElement {
  const labels = { ...defaultChatConversation2Labels, ...labelsOverride }
  const titleId = `chat-conversation-2-title-${useId()}`
  const [chatsOpen, setChatsOpen] = useState(false)
  const panel = {
    activeChatId,
    chatActions,
    chats,
    chatsError,
    chatsPending,
    labels,
    onChatAction,
    onChatsRetry,
    folders,
    groupBy,
    links,
    onGroupByChange,
    onNewChat,
    onPinChange,
    renderLink,
    statuses,
    timeZone,
    today,
  }

  return (
    <PageFrame>
      <div className="flex min-h-0 flex-1" data-slot="chat-conversation-2">
        <SidePanel
          className="hidden @4xl/page-frame:flex"
          defaultSize={panelSize}
          resize={{
            label: labels.chats,
            maxSize: 400,
            onSizeChange: onPanelSizeChange,
          }}
          side="left"
        >
          <ChatConversation2Chats {...panel} />
        </SidePanel>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <Stack
            align="center"
            className="shrink-0 px-2 pt-2 @4xl/page-frame:hidden"
            direction="row"
            justify="between"
          >
            <Sheet onOpenChange={setChatsOpen} open={chatsOpen}>
              <SheetTrigger render={<Button size="sm" variant="ghost" />}>
                <ChatsIcon aria-hidden="true" />
                {labels.chats}
              </SheetTrigger>
              <SheetPopup
                closeProps={{ 'aria-label': labels.closeChats }}
                side="left"
              >
                <SheetHeader>
                  <SheetTitle>{labels.chats}</SheetTitle>
                </SheetHeader>
                <SheetPanel>
                  <ChatConversation2Chats
                    {...panel}
                    onLeave={() => setChatsOpen(false)}
                  />
                </SheetPanel>
              </SheetPopup>
            </Sheet>
            <Button
              aria-label={labels.newChat}
              onClick={onNewChat}
              size="icon-sm"
              variant="ghost"
            >
              <NotePencilIcon aria-hidden="true" />
            </Button>
          </Stack>
          {newChat && activeChatId === undefined ? (
            <ScrollArea className="min-h-0 flex-1">{newChat}</ScrollArea>
          ) : (
            <section
              aria-labelledby={titleId}
              className="flex min-h-0 flex-1 flex-col pb-4"
            >
              <h2 className="sr-only" id={titleId}>
                {chats.find((chat) => chat.id === activeChatId)?.title ??
                  labels.title}
              </h2>
              <ChatThread {...thread} key={activeChatId} labels={labels} />
            </section>
          )}
        </div>
      </div>
    </PageFrame>
  )
}
