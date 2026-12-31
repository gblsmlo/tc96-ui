import { useLocaleTag } from '@tc96/primitives/lib/locale'
import {
  ChatTextIcon,
  ClockCounterClockwiseIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import type {
  RecordPreviewContentProps,
  RecordPreviewDefinition,
  RecordPreviewTabIdOf,
} from '@tc96/patterns/record-preview/core'
import type { SidePanelProps } from '@tc96/patterns/side-panel/core'
import { useId, useState } from 'react'
import { conversationChannels } from './channels'
import { conversationDetailsSchema } from './contact-schema-ui'
import type { ConversationCommandsProps } from './conversation-header'
import type { ConversationListProps } from './conversation-list'
import type { ConversationThreadProps } from './conversation-thread'
import { defaultConversationLabels } from './labels'
import type { ConversationInboxProps } from './types'

const schemaIcons = {
  conversation: ChatTextIcon,
  history: ClockCounterClockwiseIcon,
  team: UsersThreeIcon,
}

/** Turns the props of an inbox into the props of its parts, and keeps the open tab of the details. */
export function useConversationInbox<S extends RecordPreviewDefinition>({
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
  locale: localeProp,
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
  schema = conversationDetailsSchema as unknown as S,
  timeZone,
  today,
  ...listProps
}: Readonly<ConversationInboxProps<S>>) {
  const locale = useLocaleTag(localeProp)
  const titleId = `conversation-title-${useId()}`
  const [tab, setTab] = useState<RecordPreviewTabIdOf<S>>()
  const labels = { ...defaultConversationLabels, ...labelsProp }
  const channels = { ...conversationChannels, ...channelsProp }
  const dates = { locale, timeZone, today }

  const commands: ConversationCommandsProps = {
    closed: conversation?.closed ?? false,
    disabled: pending || error,
    labels,
    moreActions,
    onClosedChange,
    onMoreAction,
  }
  const detailsPanel: SidePanelProps = {
    defaultSize: detailsSize,
    resize: {
      label: labels.resizeDetails,
      maxSize: 460,
      minSize: 300,
      onSizeChange: onDetailsSizeChange,
    },
    side: 'right',
    title: labels.details,
  }
  const list: ConversationListProps = {
    ...listProps,
    activeId: conversation?.id,
    channels,
    dates,
    labels,
  }
  const listPanel: SidePanelProps = {
    defaultSize: listSize,
    resize: {
      label: labels.resizeList,
      maxSize: 460,
      minSize: 320,
      onSizeChange: onListSizeChange,
    },
    side: 'left',
    title: labels.title,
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
  const thread: ConversationThreadProps = {
    contact: conversation?.contact,
    dates,
    error,
    labels,
    messages,
    onRetry,
    onSend,
    pending,
  }

  return {
    channel: conversation ? channels[conversation.channel] : undefined,
    commands,
    detailsPanel,
    labels,
    list,
    listPanel,
    preview,
    thread,
    titleId,
  }
}
