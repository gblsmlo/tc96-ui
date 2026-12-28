import type {
  ActivityCommentContractProps,
  ActivityGroupContractProps,
  ActivityItemContractProps,
  ActivitySentenceContractProps,
} from '@tc96/core/contracts/activity'
import { cn } from '@tc96/utils'
import * as React from 'react'
import { View, type ViewProps } from 'react-native'
import { Text } from '../../components/text'
import { isPart } from '../../internal/parts'
import { PersonMark } from '../../internal/person-mark'

const LastContext = React.createContext(true)

export interface ActivityGroupProps
  extends ActivityGroupContractProps, ViewProps {
  className?: string
}

/** The entries of one day, or the answers to a comment. Its direct children are `ActivityItem`s, joined by a line. */
export function ActivityGroup({
  children,
  className,
  label,
  ...props
}: ActivityGroupProps): React.ReactElement {
  const items = React.Children.toArray(children)

  return (
    <View className={cn('gap-3', className)} {...props}>
      {label ? (
        <Text foreground="muted" role="heading" size="xs" weight="medium">
          {label}
        </Text>
      ) : null}
      <View aria-label={label} role="list">
        {items.map((item, index) => (
          <LastContext.Provider
            key={React.isValidElement(item) ? item.key : index}
            value={index === items.length - 1}
          >
            {item}
          </LastContext.Provider>
        ))}
      </View>
    </View>
  )
}

export interface ActivityItemProps
  extends ActivityItemContractProps, ViewProps {
  className?: string
  /** The sign of what happened, up to 14 points. `person` wins over it. */
  icon?: React.ReactNode
  /** The answers to a comment, in an `ActivityGroup` with no label. */
  replies?: React.ReactNode
  /** One button at the end of the first line. */
  trailing?: React.ReactNode
}

/** One entry: who did it or a sign of what happened, and an `ActivitySentence` or an `ActivityComment`. */
export function ActivityItem({
  children,
  className,
  icon,
  person,
  replies,
  trailing,
  ...props
}: ActivityItemProps): React.ReactElement {
  const last = React.useContext(LastContext)
  const framed = React.Children.toArray(children).some(
    (child) =>
      isPart(child, ActivityComment) &&
      (child as React.ReactElement<ActivityCommentProps>).props.variant ===
        'card',
  )

  return (
    <View
      className={cn('flex-row gap-3', !last && 'pb-5', className)}
      role="listitem"
      {...props}
    >
      {last ? null : (
        <View
          aria-hidden
          className={cn(
            'absolute start-[11.5px] bottom-1 w-px bg-border',
            framed ? 'top-10' : 'top-9',
          )}
        />
      )}
      <View
        className={cn('h-8 w-6 items-center justify-center', framed && 'mt-1')}
      >
        {person ? (
          <PersonMark person={person} size="sm" />
        ) : (
          <View
            aria-hidden
            className="size-6 items-center justify-center rounded-sm bg-muted"
          >
            {icon}
          </View>
        )}
      </View>
      <View className="flex-1 gap-3">
        <View className="flex-row gap-2">
          <View className="flex-1">{children}</View>
          {trailing ? (
            <View className="h-8 shrink-0 justify-center">{trailing}</View>
          ) : null}
        </View>
        {replies}
      </View>
    </View>
  )
}

export interface ActivitySentenceProps
  extends ActivitySentenceContractProps, ViewProps {
  className?: string
}

/** What happened, in one sentence: the actor, the verb, the thing and when. */
export function ActivitySentence({
  actor,
  className,
  object,
  preposition,
  subject,
  time,
  verb,
  ...props
}: ActivitySentenceProps): React.ReactElement {
  const parts = [
    { name: 'actor', text: actor },
    { muted: true, name: 'verb', text: verb },
    { name: 'subject', text: subject },
    { muted: true, name: 'preposition', text: preposition },
    { name: 'object', text: object },
    { muted: true, name: 'time', text: time && `· ${time}` },
  ].filter(({ text }) => text)

  return (
    <View className={cn('min-h-8 justify-center', className)} {...props}>
      <Text size="sm">
        {parts.map(({ muted, name, text }, index) => (
          <React.Fragment key={name}>
            {index > 0 ? ' ' : null}
            <Text
              foreground={muted ? 'muted' : 'base'}
              size={name === 'time' ? 'xs' : 'sm'}
            >
              {text}
            </Text>
          </React.Fragment>
        ))}
      </Text>
    </View>
  )
}

export interface ActivityCommentProps
  extends ActivityCommentContractProps, ViewProps {
  /** Buttons in the header of a `card`. In `plain` they go in the `trailing` of the row. */
  actions?: React.ReactNode
  className?: string
}

/** What a person wrote. A string becomes its text. `card` puts the author and the time inside the frame. */
export function ActivityComment({
  actions,
  actor,
  children,
  className,
  time,
  variant = 'plain',
  verb,
  ...props
}: ActivityCommentProps): React.ReactElement {
  const card = variant === 'card'
  const body =
    typeof children === 'string' ? <Text size="sm">{children}</Text> : children
  const frame = 'rounded-lg border border-border bg-card'

  return (
    <View
      className={cn(
        card && [frame, 'shadow-(shadow:--card-shadow)'],
        className,
      )}
      {...props}
    >
      {card ? (
        <View className="min-h-10 flex-row items-center gap-2 border-border border-b ps-3 pe-1">
          <Text className="shrink" size="sm" truncate weight="medium">
            {actor}
          </Text>
          {time ? (
            <Text foreground="muted" size="xs">
              {time}
            </Text>
          ) : null}
          {actions ? (
            <View className="ms-auto flex-row items-center gap-1">
              {actions}
            </View>
          ) : null}
        </View>
      ) : (
        <ActivitySentence actor={actor} time={time} verb={verb} />
      )}
      <View className={cn('p-3', !card && cn(frame, 'mt-1'))}>{body}</View>
    </View>
  )
}
