import type {
  BlogSectionCover,
  BlogSectionLoadLabels,
  BlogSectionLoadProps,
  BlogSectionRenderLink,
} from '../shared/types'

export type BlogSection2Cover = BlogSectionCover

export interface BlogSection2Story {
  /** Topic shown in the pill over the cover. */
  category?: string
  cover: BlogSection2Cover
  /** Address of the story; without it the card is not a link. */
  href?: string
  id: string
  /** Short line above the title, such as the series the story belongs to. */
  kicker?: string
  title: string
}

/** Texts of `BlogSection2`; every key has an English default. */
export type BlogSection2Labels = BlogSectionLoadLabels

/** Props of `BlogSection2`; `pending`, `error` and `onRetry` come from the shared blog section load state. */
export interface BlogSection2Props extends BlogSectionLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Paragraph beside the title from `lg`, under it below. */
  description?: string
  /** Small uppercase line above the title. */
  eyebrow?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<BlogSection2Labels>
  /** Builds the element of each link from its `href`. Defaults to a plain anchor. */
  renderLink?: BlogSectionRenderLink
  /** Cover stories in display order; an empty list renders the empty state. */
  stories: readonly BlogSection2Story[]
  /** Heading of the section, rendered as an `h2`. */
  title: string
}
