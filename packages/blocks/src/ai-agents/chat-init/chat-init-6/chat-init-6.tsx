'use client'

import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { ChatActivities } from '../shared/chat-activities'
import { ChatStart } from '../shared/chat-start'
import { defaultChatInit6Labels } from './labels'
import type { ChatInit6Props } from './types'

/** First screen of a chat that is also the inbox of the person, with the composer near the middle of the screen: a title and the composer, the actions of the platform under it and then what reached the person, each activity with its kind in a frame and its status as a badge, and a filter at the end of the title. Controlled: the app creates the conversation in `onSend`, marks an activity in `onUnreadChange` and applies the menu in `onActivityAction`. */
export function ChatInit6({
  actions,
  activities,
  activityActions,
  activityStatuses,
  activityTypes,
  className,
  error,
  labels: labelsOverride,
  locale,
  now,
  onActivityAction,
  onRetry,
  onUnreadChange,
  pending,
  renderLink,
  ...options
}: Readonly<ChatInit6Props>): ReactElement {
  const labels = { ...defaultChatInit6Labels, ...labelsOverride }

  return (
    <ChatStart
      {...options}
      actions={actions}
      actionsLabel={labels.actions}
      className={cn('pt-[max(--spacing(10),32svh)]', className)}
      labels={labels}
      slot="chat-init-6"
    >
      <div className="mt-10 empty:hidden">
        <ChatActivities
          activities={activities}
          activityActions={activityActions}
          activityStatuses={activityStatuses}
          activityTypes={activityTypes}
          error={error}
          framed
          labels={labels}
          locale={locale}
          now={now}
          onActivityAction={onActivityAction}
          onRetry={onRetry}
          onUnreadChange={onUnreadChange}
          pending={pending}
          renderLink={renderLink}
        />
      </div>
    </ChatStart>
  )
}
