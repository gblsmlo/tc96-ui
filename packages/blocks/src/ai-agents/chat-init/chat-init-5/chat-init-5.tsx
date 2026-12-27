'use client'

import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { ChatActivities } from '../shared/chat-activities'
import { ChatStart } from '../shared/chat-start'
import { defaultChatInit5Labels } from './labels'
import type { ChatInit5Props } from './types'

/** First screen of a chat that is also the inbox of the person: a title and the composer, the actions of the platform under it and then what reached the person, conversations included, with a filter at the end of the title. Controlled: the app creates the conversation in `onSend`, marks an activity in `onUnreadChange` and applies the menu in `onActivityAction`. */
export function ChatInit5({
  actions,
  activities,
  activityActions,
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
}: Readonly<ChatInit5Props>): ReactElement {
  const labels = { ...defaultChatInit5Labels, ...labelsOverride }

  return (
    <ChatStart
      {...options}
      actions={actions}
      actionsLabel={labels.actions}
      className={cn('pt-[max(--spacing(10),18svh)]', className)}
      labels={labels}
      slot="chat-init-5"
    >
      <div className="mt-10 empty:hidden">
        <ChatActivities
          activities={activities}
          activityActions={activityActions}
          activityTypes={activityTypes}
          error={error}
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
