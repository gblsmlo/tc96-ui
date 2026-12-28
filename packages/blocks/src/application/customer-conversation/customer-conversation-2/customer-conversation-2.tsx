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
import { ConversationDock } from './conversation-dock'
import { DetailsRail } from './details-rail'
import { defaultCustomerConversation2Labels } from './labels'
import { PanelToggle } from './panel-toggle'
import type { CustomerConversation2Props } from './types'
import { usePanelOpen } from './use-panel-open'

/** The inbox of a team that answers customers on several channels, with panels that collapse: a button at the start of the header leaves the conversations as a floating dock of avatars, and one at its end leaves the details as a rail with the icon of each tab. The dock and the rail still open a conversation and a tab, and bring their panel back at the width it had. A page for the content of an app shell: in a narrow space the same places of the header open the list in a sheet and the details in a modal preview. Controlled: the app owns the conversations, the messages and the details, and saves each change, the expanded panels included. */
export function CustomerConversation2<
  S extends RecordPreviewDefinition = CustomerConversation2Schema,
>({
  defaultDetailsOpen = true,
  defaultListOpen = true,
  detailsOpen,
  listOpen,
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
  const panelLabels = {
    ...defaultCustomerConversation2Labels,
    ...props.labels,
  }
  const detailsState = usePanelOpen({
    defaultOpen: defaultDetailsOpen,
    onOpenChange: onDetailsOpenChange,
    open: detailsOpen,
  })
  const listState = usePanelOpen({
    defaultOpen: defaultListOpen,
    onOpenChange: onListOpenChange,
    open: listOpen,
  })
  const [previewOpen, setPreviewOpen] = useState(false)
  const hasDetails = Boolean(conversation || pending)

  return (
    <PageFrame>
      <div className="flex min-h-0 flex-1" data-slot="customer-conversation-2">
        <SidePanel
          {...listPanel}
          className="hidden @4xl/page-frame:flex"
          open={listState.open}
        >
          <ConversationList {...list} />
        </SidePanel>
        {listState.open ? null : (
          <ConversationDock
            expandLabel={panelLabels.expandList}
            list={list}
            panel={listState}
          />
        )}
        <section
          aria-labelledby={conversation ? titleId : undefined}
          className="flex min-h-0 min-w-0 flex-1 flex-col pb-4"
        >
          <ConversationHeader narrowOnly={!hasDetails && !listState.open}>
            {listState.open ? (
              <PanelToggle
                aria-expanded
                className="hidden @4xl/page-frame:inline-flex"
                label={panelLabels.collapseList}
                onClick={listState.onToggle}
                ref={listState.controlRef}
                side="left"
              />
            ) : null}
            <ConversationListSheet
              list={list}
              render={
                <PanelToggle
                  className="@4xl/page-frame:hidden"
                  label={labels.title}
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
                {detailsState.open ? (
                  <PanelToggle
                    aria-expanded
                    className="hidden @6xl/page-frame:inline-flex"
                    label={panelLabels.collapseDetails}
                    onClick={detailsState.onToggle}
                    ref={detailsState.controlRef}
                    side="right"
                  />
                ) : null}
                <PanelToggle
                  aria-expanded={previewOpen}
                  aria-haspopup="dialog"
                  className="@6xl/page-frame:hidden"
                  label={labels.details}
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
            open={detailsState.open}
          >
            <RecordPreviewContent {...preview} />
          </SidePanel>
        ) : null}
        {hasDetails && !detailsState.open ? (
          <DetailsRail
            expandLabel={panelLabels.expandDetails}
            label={labels.details}
            panel={detailsState}
            preview={preview}
          />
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
