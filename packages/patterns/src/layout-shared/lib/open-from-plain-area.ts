import type { MouseEvent } from 'react'
import { interactiveControls } from './interactive-descendants'

export function openFromPlainArea(
  event: MouseEvent<HTMLElement>,
  rowSelector: string,
  triggerSelector: string,
) {
  const area = event.currentTarget
  const target = event.target

  if (
    event.defaultPrevented ||
    !(target instanceof Element) ||
    !area.contains(target)
  ) {
    return
  }

  const control = target.closest(interactiveControls)

  if (control && area.contains(control)) return

  area
    .closest(rowSelector)
    ?.querySelector<HTMLButtonElement>(triggerSelector)
    ?.click()
}
