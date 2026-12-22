'use client'

import {
  ArrowDownIcon,
  ArrowElbowDownLeftIcon,
  ArrowUpIcon,
  MagnifyingGlassIcon,
} from '@phosphor-icons/react'
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogTrigger,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@tc96/patterns/command/command'
import { Button } from '@tc96/primitives/button'
import { Kbd, KbdGroup } from '@tc96/primitives/kbd'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@tc96/primitives/sidebar'
import { type ReactElement, useEffect, useMemo, useState } from 'react'
import {
  type ShellNavGroup,
  type ShellRoute,
  type ShellRouteGroup,
  toShellRoutes,
} from '../../core'
import { useAppShellContext } from '../../store/app-shell-context'

function SearchShortcut(): ReactElement {
  return (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  )
}

export interface AppShellSearchProps {
  /** The navigation groups whose items become the search results. */
  groups: ShellNavGroup[]
  /** Called with the href of the page picked. */
  onNavigate?: (href: string) => void
  /** Where the button sits: a menu item of the sidebar, or a button of the main header. Defaults to `sidebar`. */
  placement?: 'sidebar' | 'header'
}

/**
 * The search button and its command dialog over the navigation items; it also opens on the keyboard shortcut.
 */
export function AppShellSearch({
  groups,
  onNavigate,
  placement = 'sidebar',
}: Readonly<AppShellSearchProps>): ReactElement {
  const { labels } = useAppShellContext('AppShellSearch')
  const inSidebar = placement === 'sidebar'
  const [open, setOpen] = useState(false)
  const routes = useMemo(() => toShellRoutes(groups), [groups])

  useEffect(() => {
    const toggle = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((current) => !current)
      }
    }
    document.addEventListener('keydown', toggle)
    return () => document.removeEventListener('keydown', toggle)
  }, [])

  const dialog = (
    <CommandDialog onOpenChange={setOpen} open={open}>
      <CommandDialogTrigger
        render={
          inSidebar ? (
            <SidebarMenuButton tooltip={labels.search} variant="outline" />
          ) : (
            <Button size="sm" variant="outline" />
          )
        }
      >
        <MagnifyingGlassIcon aria-hidden="true" />
        <span className={inSidebar ? undefined : 'max-sm:sr-only'}>
          {labels.search}
        </span>
        <span
          className={
            inSidebar
              ? 'ms-auto group-data-[collapsible=icon]:hidden'
              : 'max-sm:hidden'
          }
        >
          <SearchShortcut />
        </span>
      </CommandDialogTrigger>
      <CommandDialogPopup aria-label={labels.search}>
        <Command items={routes}>
          <CommandInput
            aria-label={labels.search}
            placeholder={labels.searchPlaceholder}
          />
          <CommandPanel>
            <CommandEmpty>{labels.searchEmpty}</CommandEmpty>
            <CommandList>
              {(group: ShellRouteGroup) => (
                <CommandGroup
                  items={group.items}
                  key={group.value ?? group.items[0]?.value}
                >
                  {group.value ? (
                    <CommandGroupLabel>{group.value}</CommandGroupLabel>
                  ) : null}
                  <CommandCollection>
                    {(route: ShellRoute) => (
                      <CommandItem
                        key={route.value}
                        onClick={() => {
                          setOpen(false)
                          onNavigate?.(route.value)
                        }}
                        value={route}
                      >
                        {route.label}
                      </CommandItem>
                    )}
                  </CommandCollection>
                </CommandGroup>
              )}
            </CommandList>
          </CommandPanel>
          <CommandFooter>
            <span className="flex items-center gap-2">
              <KbdGroup>
                <Kbd>
                  <ArrowUpIcon aria-hidden="true" />
                </Kbd>
                <Kbd>
                  <ArrowDownIcon aria-hidden="true" />
                </Kbd>
              </KbdGroup>
              {labels.searchNavigate}
            </span>
            <span className="flex items-center gap-2">
              <Kbd>
                <ArrowElbowDownLeftIcon aria-hidden="true" />
              </Kbd>
              {labels.searchOpen}
            </span>
            <span className="flex items-center gap-2">
              <Kbd>Esc</Kbd>
              {labels.searchClose}
            </span>
          </CommandFooter>
        </Command>
      </CommandDialogPopup>
    </CommandDialog>
  )
  if (!inSidebar) return dialog

  return (
    <SidebarMenu>
      <SidebarMenuItem>{dialog}</SidebarMenuItem>
    </SidebarMenu>
  )
}
