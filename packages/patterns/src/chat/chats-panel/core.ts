import type { useRender } from '@base-ui/react/use-render'
import type { IconModule } from '@thesvg/icons'
import type { ComponentProps, ReactNode } from 'react'

/** Shell of `ChatsPanel`: no card, a card around header and body, or a card around the body only. */
export type ChatsPanelVariant = 'card' | 'inset' | 'plain'

/** The width sizes a skeleton text bar can take. */
export const chatsPanelSkeletonWidths = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export type ChatsPanelSkeletonWidth = (typeof chatsPanelSkeletonWidths)[number]

export interface ChatsPanelProps {
  /** Content after the title in the header, such as a `ViewSettings`; renders only when passed. */
  actions?: ReactNode
  /** The body of the panel: a `ChatsPanelList`, a `ChatsPanelSkeleton` or an empty state. */
  children?: ReactNode
  /** Extra classes for the root; the consumer sets the height here. */
  className?: string
  /** Heading that names the panel and its list. */
  title: ReactNode
  /** Shell of the panel. */
  variant?: ChatsPanelVariant
}

/** Props of `ChatsPanelList`: those of a `ul`. */
export type ChatsPanelListProps = ComponentProps<'ul'>

export interface ChatsPanelItemProps extends Omit<
  useRender.ComponentProps<'button'>,
  'children' | 'name'
> {
  /** The avatar, an `<Avatar size="lg">` to match the skeleton; hidden from assistive technology. */
  avatar: ReactNode
  /** Brand mark of the channel, an `@thesvg/icons` module drawn as an image. */
  channel?: Pick<IconModule, 'svg' | 'title'>
  /** Spoken name of the channel; defaults to the `title` of `channel`. */
  channelLabel?: string
  /** Name of the contact. */
  name: ReactNode
  /** Last message line. */
  preview?: ReactNode
  /** Marks the open conversation with `aria-current`. */
  selected?: boolean
  /** Time of the last message. */
  time?: ReactNode
  /** Unread messages; above zero shows the badge and inks the preview. */
  unreadCount?: number
  /** Spoken unread text, already pluralized; dropped when the count is zero. */
  unreadLabel?: string
}

export interface ChatsPanelItemSkeletonProps {
  /** Width of the name bar. */
  nameWidth?: ChatsPanelSkeletonWidth
  /** Width of the preview bar. */
  previewWidth?: ChatsPanelSkeletonWidth
}

export interface ChatsPanelSkeletonProps {
  /** Number of placeholder rows. */
  count?: number
  /** Accessible name of the loading status. */
  label: string
}
