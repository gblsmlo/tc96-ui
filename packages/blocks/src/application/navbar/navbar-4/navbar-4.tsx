import { ClockCounterClockwiseIcon, XIcon } from '@phosphor-icons/react'
import {
  Navbar,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarTitle } from '@tc96/patterns/navbar/composition/navbar-title/navbar-title'
import { Button } from '@tc96/primitives/button'
import { Switch } from '@tc96/primitives/switch'
import { type ReactElement, useId } from 'react'
import { defaultNavbar4Labels } from './labels'
import type { Navbar4Props } from './types'

/**
 * Editor header with the document title, a save status line, an activation
 * switch and history, test, submit and close actions. Each control renders
 * only when its handler is provided. It assembles the `navbar` pattern and
 * never saves by itself.
 */
export function Navbar4({
  active,
  labels: labelsProp,
  onActiveChange,
  onClose,
  onHistory,
  onSubmit,
  onTest,
  pending = false,
  savedText,
  title,
}: Readonly<Navbar4Props>): ReactElement {
  const labels = { ...defaultNavbar4Labels, ...labelsProp }
  const activeLabelId = useId()

  return (
    <Navbar>
      <NavbarStart>
        {onClose ? (
          <Button
            aria-label={labels.close}
            onClick={onClose}
            size="icon-sm"
            variant="ghost"
          >
            <XIcon aria-hidden="true" />
          </Button>
        ) : null}
        <NavbarTitle description={savedText}>{title}</NavbarTitle>
      </NavbarStart>
      <NavbarEnd>
        {onActiveChange ? (
          <div className="flex items-center gap-2">
            <span className="text-sm" id={activeLabelId}>
              {labels.active}
            </span>
            <Switch
              aria-labelledby={activeLabelId}
              checked={Boolean(active)}
              onCheckedChange={onActiveChange}
            />
          </div>
        ) : null}
        {onTest ? (
          <Button
            disabled={pending}
            onClick={onTest}
            size="sm"
            variant="outline"
          >
            {labels.test}
          </Button>
        ) : null}
        {onHistory ? (
          <Button
            aria-label={labels.history}
            onClick={onHistory}
            size="icon-sm"
            variant="ghost"
          >
            <ClockCounterClockwiseIcon aria-hidden="true" />
          </Button>
        ) : null}
        {onSubmit ? (
          <Button
            aria-busy={pending}
            disabled={pending}
            onClick={onSubmit}
            size="sm"
          >
            {labels.submit}
          </Button>
        ) : null}
      </NavbarEnd>
    </Navbar>
  )
}
