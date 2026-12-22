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
import { Kbd, KbdGroup } from '@tc96/primitives/kbd'
import { type ReactElement, type ReactNode, useEffect, useState } from 'react'
import type { HeaderLabels, HeaderSearchGroup, HeaderSearchItem } from '../core'

interface HeaderSearchProps {
  children: ReactNode
  groups: HeaderSearchGroup[]
  labels: HeaderLabels
  onSelect?: (value: string) => void
  trigger: ReactElement
}

export function HeaderSearch({
  children,
  groups,
  labels,
  onSelect,
  trigger,
}: Readonly<HeaderSearchProps>): ReactElement {
  const [open, setOpen] = useState(false)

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

  return (
    <CommandDialog onOpenChange={setOpen} open={open}>
      <CommandDialogTrigger render={trigger}>
        <MagnifyingGlassIcon aria-hidden="true" />
        {children}
      </CommandDialogTrigger>
      <CommandDialogPopup aria-label={labels.search}>
        <Command items={groups}>
          <CommandInput
            aria-label={labels.search}
            placeholder={labels.searchPlaceholder}
          />
          <CommandPanel>
            <CommandEmpty>{labels.searchEmpty}</CommandEmpty>
            <CommandList>
              {(group: HeaderSearchGroup) => (
                <CommandGroup
                  items={group.items}
                  key={group.value ?? group.items[0]?.value}
                >
                  {group.value ? (
                    <CommandGroupLabel>{group.value}</CommandGroupLabel>
                  ) : null}
                  <CommandCollection>
                    {(item: HeaderSearchItem) => (
                      <CommandItem
                        key={item.value}
                        onClick={() => {
                          setOpen(false)
                          onSelect?.(item.value)
                        }}
                        value={item}
                      >
                        {item.label}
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
}

export function HeaderSearchShortcut(): ReactElement {
  return (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  )
}
