import type { ReactNode } from 'react'
import type { HeroActionProps } from '../shared/types'

export type { HeroAction as Hero1Action } from '../shared/types'

export interface Hero1Announcement {
  /** With it the pill is a link. */
  href?: string
  label: string
}

export interface Hero1Highlight {
  /** Decorative mark before the label, such as a framework logo. */
  icon?: ReactNode
  id: string
  label: string
}

/** Props of `Hero1`; every text is content the app passes, so the block has no default text. */
export interface Hero1Props extends HeroActionProps {
  /** Pill above the title, for a launch or a status. */
  announcement?: Hero1Announcement
  /** Extra classes merged into the root element. */
  className?: string
  /** Paragraph under the title. */
  description?: string
  /** Short facts listed between the description and the actions. */
  highlights?: readonly Hero1Highlight[]
  /** The product art of the second column: an image or a rebuilt screen. It is drawn in a rounded frame and is decorative unless it carries its own text alternative. */
  media?: ReactNode
  /** The page heading, rendered as the only `h1`. */
  title: string
  /** Second line of the heading, in the muted tone. */
  titleAccent?: string
}
