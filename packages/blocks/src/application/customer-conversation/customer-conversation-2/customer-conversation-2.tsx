'use client'

import { PageFrame } from '@tc96/patterns/page/composition/page-frame/page-frame'
import { RecordPreviewContent } from '@tc96/patterns/record-preview/composition/record-preview-content/record-preview-content'
import { RecordPreviewView } from '@tc96/patterns/record-preview/composition/record-preview-view/record-preview-view'
import type { RecordPreviewDefinition } from '@tc96/patterns/record-preview/core'
import { SidePanel } from '@tc96/patterns/side-panel/components/side-panel'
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
import type { CustomerConversation2Schema } from './contact-schema-ui'
import { defaultCustomerConversation2Labels } from './labels'
import { PanelToggle } from './panel-toggle'
import type { CustomerConversation2Props } from './types'

/** The inbox of a team that answers customers on several channels, with panels the person can put away: a button at the start of the header hides the conversations and one at its end hides the details, so the open conversation takes the space. Each panel keeps its width for when it returns. A page for the content of an app shell: in a narrow space the same places open the list in a sheet and the details in a modal preview. Controlled: the app owns the conversations, the messages and the details, and saves each change, the open panels included. */
export function CustomerConversation2<
  S extends RecordPreviewDefinition = CustomerConversation2Schema,
>({
  defaultDetailsOpen = true,
  defaultListOpen = true,
  detailsOpen: detailsOpenProp,
  listOpen: listOpenProp,
  onDetailsOpenChange,
  onListOpenChange,
  ...props
}: Readonly<CustomerConversation2Props<S>>): ReactElement {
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
  const toggleLabels = {
    ...defaultCustomerConversation2Labels,
    ...props.labels,
  }
  const [localDetailsOpen, setLocalDetailsOpen] = useState(defaultDetailsOpen)
  const [localListOpen, setLocalListOpen] = useState(defaultListOpen)
  const [previewOpen, setPreviewOpen] = useState(false)
  const detailsOpen = detailsOpenProp ?? localDetailsOpen
  const listOpen = listOpenProp ?? localListOpen
  const hasDetails = Boolean(conversation || pending)

  return (
    <PageFrame>
      <div className="flex min-h-0 flex-1" data-slot="customer-conversation-2">
        <SidePanel
          {...listPanel}
          className="hidden @4xl/page-frame:flex"
          open={listOpen}
        >
          <ConversationList {...list} />
        </SidePanel>
        <section
          aria-labelledby={conversation ? titleId : undefined}
          className="flex min-h-0 min-w-0 flex-1 flex-col pb-4"
        >
          <ConversationHeader>
            <PanelToggle
              aria-expanded={listOpen}
              className="hidden @4xl/page-frame:inline-flex"
              label={listOpen ? toggleLabels.hideList : toggleLabels.showList}
              onClick={() => {
                setLocalListOpen(!listOpen)
                onListOpenChange?.(!listOpen)
              }}
              side="left"
            />
            <ConversationListSheet
              list={list}
              render={
                <PanelToggle
                  className="@4xl/page-frame:hidden"
                  label={toggleLabels.showList}
                  side="left"
                />
              }
            />
            {conversation ? (
              <ConversationIdentity
                channel={channel}
                conversation={conversation}
                labels={labels}
                titleId={titleId}
              />
            ) : pending ? (
              <ConversationIdentitySkeleton />
            ) : null}
            {hasDetails ? (
              <Stack
                align="center"
                className="ms-auto shrink-0"
                direction="row"
                gap="1"
              >
                {conversation ? <ConversationCommands {...commands} /> : null}
                <PanelToggle
                  aria-expanded={detailsOpen}
                  className="hidden @6xl/page-frame:inline-flex"
                  label={
                    detailsOpen
                      ? toggleLabels.hideDetails
                      : toggleLabels.showDetails
                  }
                  onClick={() => {
                    setLocalDetailsOpen(!detailsOpen)
                    onDetailsOpenChange?.(!detailsOpen)
                  }}
                  side="right"
                />
                <PanelToggle
                  aria-expanded={previewOpen}
                  aria-haspopup="dialog"
                  className="@6xl/page-frame:hidden"
                  label={toggleLabels.showDetails}
                  onClick={() => setPreviewOpen(true)}
                  side="right"
                />
              </Stack>
            ) : null}
          </ConversationHeader>
          {conversation || pending || error ? (
            <ConversationThread {...thread} key={conversation?.id} />
          ) : (
            <ConversationThreadEmpty labels={labels} />
          )}
        </section>
        {hasDetails ? (
          <SidePanel
            {...detailsPanel}
            className="hidden @6xl/page-frame:flex"
            open={detailsOpen}
          >
            <RecordPreviewContent {...preview} />
          </SidePanel>
        ) : null}
        <RecordPreviewView
          {...preview}
          description={conversation?.inbox}
          onOpenChange={setPreviewOpen}
          open={previewOpen}
          title={conversation?.contact.name}
        />
      </div>
    </PageFrame>
  )
}
