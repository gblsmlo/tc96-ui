/**
 * User-visible and screen-reader strings of Navbar4; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar4Labels {
  active: string
  close: string
  history: string
  submit: string
  test: string
}

export interface Navbar4Props {
  /** Checked state of the activation switch. */
  active?: boolean
  /** Extra classes merged onto the root element. */
  className?: string
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar4Labels>
  /**
   * Called with the new switch state; the switch renders only when provided.
   */
  onActiveChange?: (active: boolean) => void
  /**
   * Called when the close button is pressed; the button renders only when
   * provided.
   */
  onClose?: () => void
  /**
   * Called when the history button is pressed; the button renders only when
   * provided.
   */
  onHistory?: () => void
  /**
   * Called when the primary button is pressed; the button renders only when
   * provided.
   */
  onSubmit?: () => void
  /**
   * Called when the test button is pressed; the button renders only when
   * provided.
   */
  onTest?: () => void
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /** Save status text shown next to the title; hidden when empty. */
  savedText?: string
  /** Document name shown at the start of the bar. */
  title: string
}
