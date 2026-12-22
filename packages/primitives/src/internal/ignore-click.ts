import type { MouseEvent } from 'react'

/** For `onClickCapture` of an element that is `aria-disabled` but still focusable: stops the click, its handlers and its default action. */
export const ignoreClick = (event: MouseEvent): void => {
  event.preventDefault()
  event.stopPropagation()
}
