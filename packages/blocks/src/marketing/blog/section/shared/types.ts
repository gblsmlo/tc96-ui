import type { RenderLink } from '@tc96/primitives/render-anchor'

export type BlogSectionRenderLink = RenderLink

export interface BlogSectionCover {
  /** Text alternative of the image; leave it out when the title beside it says the same. */
  alt?: string
  src: string
}

export interface BlogSectionLoadLabels {
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  loading: string
  retry: string
}

export interface BlogSectionLoadProps {
  /** Renders the error surface with its retry button; `pending` takes precedence. */
  error?: boolean
  /** Called by the retry button of the error surface; without it the button is not rendered. */
  onRetry?: () => void
  /** Renders the skeleton in place of the cards; wins over `error`. */
  pending?: boolean
}
