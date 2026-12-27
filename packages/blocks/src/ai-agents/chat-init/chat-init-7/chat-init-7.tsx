'use client'

import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { ChatActivities } from '../shared/chat-activities'
import { ChatStart } from '../shared/chat-start'
import { ChatInit7Deadlines } from './chat-init-7-deadlines'
import { defaultChatInit7Labels } from './labels'
import type { ChatInit7Props } from './types'

/** First screen of the chat of a law firm on a day with a deadline: one line at the top that says how many expire today, shows them and adds them to the chat, then the title and the composer near the middle of the screen, the actions of the platform and what reached the person. The alert takes the space above the title, so the composer stays in place when it comes or goes. Controlled: the app passes the deadlines of the day, adds them to `chips` in `onDeadlinesAdd`, creates the conversation in `onSend`, marks an activity in `onUnreadChange` and applies the menu in `onActivityAction`. */
export function ChatInit7({
  actions,
  activities,
  activityActions,
  activityStatuses,
  activityTypes,
  chips,
  className,
  deadlines,
  deadlinesError,
  error,
  labels: labelsOverride,
  locale,
  now,
  onActivityAction,
  onDeadlinesAdd,
  onDeadlinesRetry,
  onRetry,
  onUnreadChange,
  pending,
  renderLink,
  timeZone,
  ...options
}: Readonly<ChatInit7Props>): ReactElement {
  const labels = { ...defaultChatInit7Labels, ...labelsOverride }

  return (
    <ChatStart
      {...options}
      actions={actions}
      actionsLabel={labels.actions}
      chips={chips}
      className={cn('pt-4', className)}
      labels={labels}
      slot="chat-init-7"
      top={(focusComposer) => (
        <div className="min-h-[calc(32svh-1rem)] pb-10">
          <ChatInit7Deadlines
            added={deadlines.every(({ id }) =>
              chips?.some((chip) => chip.id === id),
            )}
            deadlines={deadlines}
            deadlinesError={deadlinesError}
            labels={labels}
            locale={locale}
            now={now}
            onDeadlinesAdd={
              onDeadlinesAdd &&
              ((ids) => {
                onDeadlinesAdd(ids)
                focusComposer()
              })
            }
            onDeadlinesRetry={onDeadlinesRetry}
            renderLink={renderLink}
            timeZone={timeZone}
          />
        </div>
      )}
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
