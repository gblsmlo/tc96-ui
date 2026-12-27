'use client'

import {
  ChatTextIcon,
  ChatsIcon,
  ClockCounterClockwiseIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import { ChatEmptyState } from '@tc96/patterns/chat/conversation/chat-states'
import { PageFrame } from '@tc96/patterns/page/composition/page-frame/page-frame'
import { RecordPreviewContent } from '@tc96/patterns/record-preview/composition/record-preview-content/record-preview-content'
import { RecordPreviewView } from '@tc96/patterns/record-preview/composition/record-preview-view/record-preview-view'
import type {
  RecordPreviewContentProps,
  RecordPreviewDefinition,
  RecordPreviewTabIdOf,
} from '@tc96/patterns/record-preview/core'
import { SidePanel } from '@tc96/patterns/side-panel/components/side-panel'
import { Button } from '@tc96/primitives/button'
import {
  Sheet,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@tc96/primitives/sheet'
import { type ReactElement, useId, useState } from 'react'
import { customerConversation1Channels } from './channels'
import {
  type CustomerConversation1Schema,
  customerConversation1Schema,
} from './contact-schema-ui'
import {
  ConversationHeader,
  ConversationHeaderSkeleton,
} from './customer-conversation-1-header'
import {
  ConversationList,
  ConversationListControls,
} from './customer-conversation-1-list'
import { ConversationThread } from './customer-conversation-1-thread'
import { defaultCustomerConversation1Labels } from './labels'
import type { CustomerConversation1Props } from './types'

const schemaIcons = {
  conversation: ChatTextIcon,
  history: ClockCounterClockwiseIcon,
  team: UsersThreeIcon,
}

/** The inbox of a team that answers customers on WhatsApp, Instagram, Messenger, email and the website: the conversations in views on the left, the open one in the middle with replies, private notes and events, and the details of the contact on the right, as the tabs of a record preview. A page for the content of an app shell: in a narrow space the list moves to a sheet and the details to a modal preview. Controlled: the app owns the conversations, the messages and the details, and saves each change. */
export function CustomerConversation1<
  S extends RecordPreviewDefinition = CustomerConversation1Schema,
>({
  calendarLocale,
  channels: channelsProp,
  conversation,
  details,
  detailsDisplayLabels,
  detailsGroupLabels,
  detailsGroups,
  detailsIcons,
  detailsLabels,
  detailsSize = 340,
  detailsSlots,
  error = false,
  labels: labelsProp,
  listSize = 360,
  locale = 'en-US',
  messages = [],
  moreActions,
  onClosedChange,
  onDetailsChange,
  onDetailsSizeChange,
  onListSizeChange,
  onMoreAction,
  onRetry,
  onSend,
  pending = false,
  schema = customerConversation1Schema as unknown as S,
  timeZone,
  today,
  ...listProps
}: Readonly<CustomerConversation1Props<S>>): ReactElement {
  const titleId = `customer-conversation-1-title-${useId()}`
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [listOpen, setListOpen] = useState(false)
  const [tab, setTab] = useState<RecordPreviewTabIdOf<S>>()
  const labels = { ...defaultCustomerConversation1Labels, ...labelsProp }
  const channels = { ...customerConversation1Channels, ...channelsProp }
  const list = {
    ...listProps,
    activeId: conversation?.id,
    channels,
    dates: { locale, timeZone, today },
    labels,
  }
  const preview: RecordPreviewContentProps<S> = {
    calendarLocale,
    displayLabels: detailsDisplayLabels,
    groupLabels: detailsGroupLabels,
    groups: detailsGroups,
    icons: { ...schemaIcons, ...detailsIcons },
    labels: detailsLabels,
    locale,
    onRetry,
    onTabChange: setTab,
    onValueChange: onDetailsChange,
    schema,
    slots: detailsSlots,
    status: pending ? 'loading' : error ? 'error' : 'ready',
    tab:
      tab ??
      (schema.display === 'tabs'
        ? (schema.tabs[0]?.id as RecordPreviewTabIdOf<S>)
        : undefined),
    timeZone,
    value: details,
  }

  return (
    <PageFrame>
      <div className="flex min-h-0 flex-1" data-slot="customer-conversation-1">
        <SidePanel
          className="hidden @4xl/page-frame:flex"
          defaultSize={listSize}
          resize={{
            label: labels.resizeList,
            maxSize: 460,
            minSize: 320,
            onSizeChange: onListSizeChange,
          }}
          side="left"
          title={labels.title}
        >
          <ConversationListControls {...list} />
          <div className="-mx-2 pt-2">
            <ConversationList {...list} />
          </div>
        </SidePanel>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="shrink-0 px-2 pt-2 @4xl/page-frame:hidden">
            <Sheet onOpenChange={setListOpen} open={listOpen}>
              <SheetTrigger render={<Button size="sm" variant="ghost" />}>
                <ChatsIcon aria-hidden="true" />
                {labels.title}
              </SheetTrigger>
              <SheetPopup
                closeProps={{ 'aria-label': labels.closeList }}
                side="left"
              >
                <SheetHeader>
                  <SheetTitle>{labels.title}</SheetTitle>
                </SheetHeader>
                <SheetPanel>
                  <ConversationListControls {...list} />
                  <div className="-mx-2 pt-2">
                    <ConversationList
                      {...list}
                      onConversationSelect={(id) => {
                        setListOpen(false)
                        listProps.onConversationSelect(id)
                      }}
                    />
                  </div>
                </SheetPanel>
              </SheetPopup>
            </Sheet>
          </div>
          {conversation || pending || error ? (
            <section
              aria-labelledby={conversation ? titleId : undefined}
              className="flex min-h-0 flex-1 flex-col pb-4"
            >
              {conversation ? (
                <ConversationHeader
                  channel={channels[conversation.channel]}
                  conversation={conversation}
                  disabled={pending || error}
                  labels={labels}
                  moreActions={moreActions}
                  onClosedChange={onClosedChange}
                  onDetailsOpen={() => setDetailsOpen(true)}
                  onMoreAction={onMoreAction}
                  titleId={titleId}
                />
              ) : pending ? (
                <ConversationHeaderSkeleton />
              ) : null}
              <ConversationThread
                contact={conversation?.contact}
                dates={list.dates}
                error={error}
                key={conversation?.id}
                labels={labels}
                messages={messages}
                onRetry={onRetry}
                onSend={onSend}
                pending={pending}
              />
            </section>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col justify-center">
              <ChatEmptyState
                description={labels.selectDescription}
                icon={<ChatsIcon aria-hidden="true" />}
                title={labels.selectTitle}
              />
            </div>
          )}
        </div>
        {conversation || pending ? (
          <SidePanel
            className="hidden @6xl/page-frame:flex"
            defaultSize={detailsSize}
            resize={{
              label: labels.resizeDetails,
              maxSize: 460,
              minSize: 300,
              onSizeChange: onDetailsSizeChange,
            }}
            side="right"
            title={labels.details}
          >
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
