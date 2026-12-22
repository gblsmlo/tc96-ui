'use client'

import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'
import {
  HeaderSearch,
  HeaderSearchShortcut,
} from '../../../header-shared/components/header-search'
import type { NavbarSearchGroup } from '../../core'
import { useNavbarContext } from '../../store/navbar-context'

export interface NavbarSearchProps {
  /** The results, in groups; a group without `value` shows no heading. */
  groups: NavbarSearchGroup[]
  /** Called with the `value` of the result picked. */
  onSelect?: (value: string) => void
  /** `button` is compact, for the end of the bar; `field` looks like an input, for the center. Defaults to `button`. */
  variant?: 'button' | 'field'
}

/**
 * The search button and its command dialog; it also opens on the keyboard shortcut.
 */
export function NavbarSearch({
  groups,
  onSelect,
  variant = 'button',
}: Readonly<NavbarSearchProps>): ReactElement {
  const { labels } = useNavbarContext('NavbarSearch')
  const field = variant === 'field'

  return (
    <HeaderSearch
      groups={groups}
      labels={labels}
      onSelect={onSelect}
      trigger={
        field ? (
          <Button
            aria-label={labels.search}
            className="w-md min-w-0 max-w-full shrink justify-start"
            variant="outline"
          />
        ) : (
          <Button size="sm" variant="outline" />
        )
      }
    >
      <span
        className={
          field
            ? 'flex-1 truncate text-start text-muted-foreground'
            : 'max-sm:sr-only'
        }
      >
        {field ? labels.searchPlaceholder : labels.search}
      </span>
      <span className="max-sm:hidden">
        <HeaderSearchShortcut />
      </span>
    </HeaderSearch>
  )
}
