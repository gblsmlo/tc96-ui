import type {
  BlogSectionCover,
  BlogSectionLoadLabels,
  BlogSectionLoadProps,
  BlogSectionRenderLink,
} from '../shared/types'

export type BlogSection1Cover = BlogSectionCover

export interface BlogSection1Author {
  avatarUrl?: string
  name: string
  /** Job title or team shown under the name. */
  role?: string
}

export interface BlogSection1Post {
  author?: BlogSection1Author
  cover?: BlogSection1Cover
  excerpt?: string
  /** Address of the post; without it the card has no read link. */
  href?: string
  id: string
  /** Publication day (`2026-05-28`) or instant, in ISO 8601. */
  publishedAt?: string
  /** Minutes to read the post. */
  readingMinutes?: number
  title: string
}

/** Texts of `BlogSection1`; every key has an English default. */
export interface BlogSection1Labels extends BlogSectionLoadLabels {
  read: string
  /** Accessible name of the read link of a post. */
  readPost: (title: string) => string
  readingTime: (minutes: number) => string
}

/** Props of `BlogSection1`; `pending`, `error` and `onRetry` come from the shared blog section load state. */
export interface BlogSection1Props extends BlogSectionLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Paragraph under the title. */
  description?: string
  /** Small line above the title. */
  eyebrow?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<BlogSection1Labels>
  /** Locale used to format the publication date. Defaults to `en-US`. */
  locale?: string
  /** Posts in display order; an empty list renders the empty state. */
  posts: readonly BlogSection1Post[]
  /** Builds the element of each link from its `href`. Defaults to a plain anchor. */
  renderLink?: BlogSectionRenderLink
  /** IANA time zone used when `publishedAt` is an instant. */
  timeZone?: string
  /** Heading of the section, rendered as an `h2`. */
  title: string
}
