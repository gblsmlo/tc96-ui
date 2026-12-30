'use client'

import {
  ArrowDownIcon,
  ArrowElbowDownLeftIcon,
  ArrowUpIcon,
} from '@phosphor-icons/react'
import { Kbd, KbdGroup } from '@tc96/primitives/kbd'
import type { ReactElement } from 'react'
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogPopup,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '../../command/command'
import type { HeaderLabels, HeaderSearchGroup, HeaderSearchItem } from '../core'

export interface HeaderSearchDialogProps {
  groups: HeaderSearchGroup[]
  labels: HeaderLabels
  onOpenChange: (open: boolean) => void
  onSelect?: (value: string) => void
  open: boolean
}

export function HeaderSearchDialog({
  groups,
  labels,
  onOpenChange,
  onSelect,
  open,
}: Readonly<HeaderSearchDialogProps>): ReactElement {
  return (
    <CommandDialog onOpenChange={onOpenChange} open={open}>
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
                          onOpenChange(false)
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
