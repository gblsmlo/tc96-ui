'use client'

import { useRender } from '@base-ui/react/use-render'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Kbd, KbdGroup } from '@tc96/primitives/kbd'
import { type ReactElement, type ReactNode, useEffect, useState } from 'react'
import { useModifierKey } from '../../layout-shared/hooks/use-modifier-key'
import { onDemand, useOnDemand } from '../../layout-shared/hooks/use-on-demand'
import type { HeaderLabels, HeaderSearchGroup } from '../core'

const searchDialog = onDemand(() =>
  import('./header-search-dialog').then((module) => module.HeaderSearchDialog),
)

interface HeaderSearchProps {
  children: ReactNode
  groups: HeaderSearchGroup[]
  labels: HeaderLabels
  onSelect?: (value: string) => void
  trigger: ReactElement
}

/** The search button and the ⌘K / Ctrl+K listener. The dialog downloads when the button is approached or the shortcut is pressed. */
export function HeaderSearch({
  children,
  groups,
  labels,
  onSelect,
  trigger,
}: Readonly<HeaderSearchProps>): ReactElement {
  const [open, setOpen] = useState(false)
  const Dialog = useOnDemand(searchDialog)

  useEffect(() => {
    const toggle = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        searchDialog.request()
        setOpen((current) => !current)
      }
    }
    document.addEventListener('keydown', toggle)
    return () => document.removeEventListener('keydown', toggle)
  }, [])

  const button = useRender({
    defaultTagName: 'button',
    props: {
      'aria-expanded': open,
      'aria-haspopup': 'dialog',
      'aria-keyshortcuts': 'Meta+K Control+K',
      children: (
        <>
          <MagnifyingGlassIcon aria-hidden="true" />
          {children}
        </>
      ),
      onClick: () => {
        searchDialog.request()
        setOpen(true)
      },
      onFocus: searchDialog.request,
      onPointerEnter: searchDialog.request,
    },
    render: trigger,
  })

  return (
    <>
      {button}
      {Dialog === null ? null : (
        <Dialog
          groups={groups}
          labels={labels}
          onOpenChange={setOpen}
          onSelect={onSelect}
          open={open}
        />
      )}
    </>
  )
}

export function HeaderSearchShortcut(): ReactElement {
  const modifier = useModifierKey()
  return (
    <KbdGroup aria-hidden="true">
      <Kbd>{modifier}</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  )
}
