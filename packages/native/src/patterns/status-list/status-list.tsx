import type { RecordStatusItemContractProps } from '@tc96/core/contracts/status-list'
import { cn } from '@tc96/utils'
import * as React from 'react'
import { AccessibilityInfo, View, type ViewProps } from 'react-native'
import { Text } from '../../components/text'
import { Divided } from '../../internal/divided'
import { StatusMark } from './status-mark'

export interface RecordStatusListProps extends ViewProps {
  className?: string
  /** Names the list. */
  label: string
}

/** A named list of work in progress, such as the rows of an import. Its direct children are `RecordStatusItem`s. */
export function RecordStatusList({
  children,
  className,
  label,
  ...props
}: RecordStatusListProps): React.ReactElement {
  return (
    <View
      aria-label={label}
      className={cn(
        'overflow-hidden rounded-lg border border-border',
        className,
      )}
      role="list"
      {...props}
    >
      <Divided>{children}</Divided>
    </View>
  )
}

export interface RecordStatusItemProps
  extends RecordStatusItemContractProps, ViewProps {
  /** Content at the end of the row, such as a button that tries again. */
  action?: React.ReactNode
  /** Read aloud when `status` changes. Without it, the change is silent. */
  announcement?: string
  className?: string
  /** What the status means, such as the reason of a failure. */
  detail?: string
  title: string
}

/** One row: the sign of the status, the name of the work, a detail and an action. */
export function RecordStatusItem({
  action,
  announcement,
  className,
  detail,
  status,
  title,
  ...props
}: RecordStatusItemProps): React.ReactElement {
  const previous = React.useRef(status)

  React.useEffect(() => {
    if (previous.current === status) return
    previous.current = status
    if (announcement) AccessibilityInfo.announceForAccessibility(announcement)
  }, [announcement, status])

  return (
    <View
      className={cn(
        'min-h-10 flex-row items-center gap-3 px-3 py-1',
        status === 'failed' && 'bg-destructive/8 dark:bg-destructive/16',
        className,
      )}
      role="listitem"
      {...props}
    >
      <View accessible className="flex-1 flex-row gap-3">
        <StatusMark status={status} />
        <View className="flex-1 flex-row flex-wrap gap-x-2">
          <Text size="sm" weight="medium">
            {title}
          </Text>
          {detail ? (
            <Text
              foreground={status === 'failed' ? 'destructive' : 'muted'}
              size="sm"
            >
              {detail}
            </Text>
          ) : null}
        </View>
      </View>
      {action ? (
        <View className="shrink-0 flex-row items-center gap-1">{action}</View>
      ) : null}
    </View>
  )
}
