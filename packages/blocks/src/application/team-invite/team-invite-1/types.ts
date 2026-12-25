/** Texts of `TeamInvite1`; every key has an English default. */
export interface TeamInvite1Labels {
  copied: string
  copyLink: string
  description: string
  invite: string
  title: string
}

/** Props of `TeamInvite1`. */
export interface TeamInvite1Props {
  /** Extra classes merged into the root element. */
  className?: string
  /** Shows the copy-link action in its confirmed state, with a check icon and the `copied` text. */
  copied?: boolean
  /** Overrides any of the block texts. */
  labels?: Partial<TeamInvite1Labels>
  /** Called by the copy-link action; without it the action is not rendered. */
  onCopyLink?: () => void
  /** Called by the invite action; without it the action is not rendered. */
  onInvite?: () => void
}
