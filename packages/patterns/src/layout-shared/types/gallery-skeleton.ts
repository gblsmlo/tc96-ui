import type { CollectionDensity } from './density'

/** Shape of a skeleton card, so it keeps the height of a loaded card. */
export interface GalleryRowSkeletonAnatomy {
  /** Shows an action button placeholder in the header. Defaults to false. */
  action?: boolean
  /** Card padding step, the `density` of `Card`. Defaults to `comfortable`. */
  density?: CollectionDensity
  /** Placeholder lines of the description; 0 omits it. Defaults to 1. */
  descriptionLines?: number
  /** Shows the eyebrow placeholder above the title. Defaults to true. */
  eyebrow?: boolean
  /** Shows the footer placeholder. Defaults to true. */
  footer?: boolean
  /** Draws the line above the footer; without it the footer joins the body. Defaults to true. */
  footerSeparator?: boolean
  /** Shows a 16:9 placeholder above the header, for a card with a preview. Defaults to false. */
  media?: boolean
  /** Placeholder lines of the title. Defaults to 1. */
  titleLines?: 1 | 2
}
