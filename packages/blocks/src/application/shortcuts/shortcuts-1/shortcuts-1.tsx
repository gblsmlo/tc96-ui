import { IconFrame } from '@tc96/primitives/icon-frame'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { WidgetShell } from '@tc96/patterns/widgets/shared/widget-shell'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { cloneElement, type ReactElement } from 'react'
import { sectionLoadState } from '../../shared/load-state'
import { Shortcuts1Skeleton } from './shortcuts-1-skeleton'
import { defaultShortcuts1Labels } from './labels'
import type { Shortcuts1Props, Shortcuts1Shortcut } from './types'

const tileClassName =
  'flex flex-1 flex-col items-start gap-3 rounded-[inherit] p-5 text-left outline-none transition-colors hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring'

/** Grid of shortcut tiles; a tile with `href` renders as a link and one without renders as a button that calls `onSelect`. An empty list shows an empty state surface. Composes `WidgetShell`, `IconFrame` and `StateSurface`. It never fetches or navigates by itself; the app passes the shortcuts and the link renderer. */
export function Shortcuts1({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  onSelect,
  renderLink = renderAnchor,
  shortcuts,
}: Readonly<Shortcuts1Props>) {
  const labels = { ...defaultShortcuts1Labels, ...labelsProp }
  const loadState = sectionLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <Shortcuts1Skeleton label={labels.loading} />,
  })

  if (loadState)
    return (
      <section aria-label={labels.title} className={className}>
        {loadState}
      </section>
    )

  if (shortcuts.length === 0) {
    return (
      <StateSurface
        className={className}
        description={labels.emptyDescription}
        kind="empty"
        title={labels.emptyTitle}
      />
    )
  }

  const renderTile = (shortcut: Shortcuts1Shortcut) => {
    const ShortcutIcon = shortcut.icon
    const content = (
      <>
        <IconFrame shape="rounded">
          <ShortcutIcon />
        </IconFrame>
        <span className="grid gap-1">
          <span className="font-medium">{shortcut.title}</span>
          <span className="text-muted-foreground text-sm">
            {shortcut.description}
          </span>
        </span>
      </>
    )

    if (shortcut.href) {
      return cloneElement(
        renderLink(shortcut.href) as ReactElement<{ className: string }>,
        { className: tileClassName },
        content,
      )
    }

    return (
      <button
        className={tileClassName}
        onClick={() => onSelect?.(shortcut.id)}
        type="button"
      >
        {content}
      </button>
    )
  }

  return (
    <section aria-label={labels.title} className={className}>
      <ul className="grid list-none gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {shortcuts.map((shortcut) => (
          <li className="min-w-0" key={shortcut.id}>
            <WidgetShell
              className="h-full"
              data-shortcut={shortcut.id}
              render={<div />}
            >
              {renderTile(shortcut)}
            </WidgetShell>
          </li>
        ))}
      </ul>
    </section>
  )
}
