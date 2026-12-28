'use client'

import { ChatsIcon, SidebarSimpleIcon } from '@phosphor-icons/react'
import { PageFrame } from '@tc96/patterns/page/composition/page-frame/page-frame'
import { RecordPreviewContent } from '@tc96/patterns/record-preview/composition/record-preview-content/record-preview-content'
import { RecordPreviewView } from '@tc96/patterns/record-preview/composition/record-preview-view/record-preview-view'
import type { RecordPreviewDefinition } from '@tc96/patterns/record-preview/core'
import { SidePanel } from '@tc96/patterns/side-panel/components/side-panel'
import { Button } from '@tc96/primitives/button'
import { Stack } from '@tc96/primitives/stack'
import { type ReactElement, useState } from 'react'
import {
  ConversationCommands,
  ConversationHeader,
  ConversationIdentity,
  ConversationIdentitySkeleton,
} from '../shared/conversation-header'
import { ConversationList } from '../shared/conversation-list'
import { ConversationListSheet } from '../shared/conversation-list-sheet'
import {
  ConversationThread,
  ConversationThreadEmpty,
} from '../shared/conversation-thread'
import { useConversationInbox } from '../shared/use-conversation-inbox'
import type { CustomerConversation1Schema } from './contact-schema-ui'
import type { CustomerConversation1Props } from './types'

/** The inbox of a team that answers customers on WhatsApp, Instagram, Messenger, email and the website: the conversations in views on the left, the open one in the middle with replies, private notes and events, and the details of the contact on the right, as the tabs of a record preview. A page for the content of an app shell: in a narrow space the list moves to a sheet and the details to a modal preview. Controlled: the app owns the conversations, the messages and the details, and saves each change. */
export function CustomerConversation1<
  S extends RecordPreviewDefinition = CustomerConversation1Schema,
>(props: Readonly<CustomerConversation1Props<S>>): ReactElement {
  const { conversation, error, pending } = props
  const {
    channel,
    commands,
    detailsPanel,
    labels,
    list,
    listPanel,
    preview,
    thread,
    titleId,
  } = useConversationInbox(props)
  const [detailsOpen, setDetailsOpen] = useState(false)

  return (
    <PageFrame>
      <div className="flex min-h-0 flex-1" data-slot="customer-conversation-1">
        <SidePanel {...listPanel} className="hidden @4xl/page-frame:flex">
          <ConversationList {...list} />
        </SidePanel>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="shrink-0 px-2 pt-2 @4xl/page-frame:hidden">
            <ConversationListSheet
              list={list}
              render={<Button size="sm" variant="ghost" />}
            >
              <ChatsIcon aria-hidden="true" />
              {labels.title}
            </ConversationListSheet>
          </div>
          {conversation || pending || error ? (
            <section
              aria-labelledby={conversation ? titleId : undefined}
              className="flex min-h-0 flex-1 flex-col pb-4"
            >
              {conversation ? (
                <ConversationHeader>
                  <ConversationIdentity
                    channel={channel}
                    conversation={conversation}
                    labels={labels}
                    titleId={titleId}
                  />
                  <Stack
                    align="center"
                    className="shrink-0"
                    direction="row"
                    gap="1"
                  >
                    <Button
                      aria-label={labels.details}
                      className="@6xl/page-frame:hidden"
                      onClick={() => setDetailsOpen(true)}
                      size="icon-sm"
                      variant="ghost"
                    >
                      <SidebarSimpleIcon aria-hidden="true" mirrored />
                    </Button>
                    <ConversationCommands {...commands} />
                  </Stack>
                </ConversationHeader>
              ) : pending ? (
                <ConversationHeader pending>
                  <ConversationIdentitySkeleton />
                </ConversationHeader>
              ) : null}
              <ConversationThread {...thread} key={conversation?.id} />
            </section>
          ) : (
            <ConversationThreadEmpty labels={labels} />
          )}
        </div>
        {conversation || pending ? (
          <SidePanel {...detailsPanel} className="hidden @6xl/page-frame:flex">
            <RecordPreviewContent {...preview} />
          </SidePanel>
        ) : null}
        <RecordPreviewView
          {...preview}
          description={conversation?.inbox}
          onOpenChange={setDetailsOpen}
          open={detailsOpen}
          title={conversation?.contact.name}
        />
      </div>
    </PageFrame>
  )
}
