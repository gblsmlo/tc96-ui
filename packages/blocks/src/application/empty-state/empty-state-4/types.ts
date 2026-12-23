/** Texts of `EmptyState4`; every key has an English default. */
export interface EmptyState4Labels {
  copied: string
  copyLink: string
  description: string
  invite: string
  title: string
}

/** Props of `EmptyState4`. */
export interface EmptyState4Props {
  /** Extra classes merged into the root element. */
  className?: string
  /** Shows the copy-link action in its confirmed state, with a check icon and the `copied` text. */
  copied?: boolean
  /** Overrides any of the block texts. */
  labels?: Partial<EmptyState4Labels>
  /** Called by the copy-link action; without it the action is not rendered. */
  onCopyLink?: () => void
  /** Called by the invite action; without it the action is not rendered. */
  onInvite?: () => void
}
