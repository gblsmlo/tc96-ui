import {
  ArrowDownIcon,
  ArrowElbowDownLeftIcon,
  ArrowUpIcon,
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
  CommandSeparator,
  CommandShortcut,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Kbd, KbdGroup } from '@tc96/primitives/kbd'
import { Fragment } from 'react'
import {
  commandControls,
  type CommandEntry,
  type CommandEntryGroup,
  commandGroups,
  commandGroupsWithDisabledItem,
} from './command-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: { items: commandGroups },
  component: Command,
  parameters: { controls: commandControls },
  render: (args) => (
    <CommandDialog defaultOpen>
      <CommandDialogTrigger render={<Button variant="outline" />}>
        Open command palette
      </CommandDialogTrigger>
      <CommandDialogPopup aria-label="Command palette">
        <Command {...args}>
          <CommandInput
            aria-label="Command palette"
            placeholder="Search for apps and commands…"
          />
          <CommandPanel>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandList>
              {(group: CommandEntryGroup) => (
                <Fragment key={group.value}>
                  <CommandGroup items={group.items}>
                    <CommandGroupLabel>{group.value}</CommandGroupLabel>
                    <CommandCollection>
                      {(item: CommandEntry) => (
                        <CommandItem
                          disabled={item.disabled}
                          key={item.value}
                          onClick={() => undefined}
                          value={item}
                        >
                          {item.label}
                          {item.shortcut ? (
                            <CommandShortcut>{item.shortcut}</CommandShortcut>
                          ) : null}
                        </CommandItem>
                      )}
                    </CommandCollection>
                  </CommandGroup>
                  <CommandSeparator />
                </Fragment>
              )}
            </CommandList>
          </CommandPanel>
          <CommandFooter>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2">
                <KbdGroup>
                  <Kbd>
                    <ArrowUpIcon aria-hidden="true" />
                  </Kbd>
                  <Kbd>
                    <ArrowDownIcon aria-hidden="true" />
                  </Kbd>
                </KbdGroup>
                Navigate
              </span>
              <span className="flex items-center gap-2">
                <Kbd>
                  <ArrowElbowDownLeftIcon aria-hidden="true" />
                </Kbd>
                Open
              </span>
            </div>
            <span className="flex items-center gap-2">
              <Kbd>Esc</Kbd>
              Close
            </span>
          </CommandFooter>
        </Command>
      </CommandDialogPopup>
    </CommandDialog>
  ),
  tags: ['!autodocs'],
  title: 'Patterns/Command/States',
})

/** The user can reach Billing with the arrow keys, but cannot run it. */
export const DisabledItem = meta.story({
  args: { items: commandGroupsWithDisabledItem },
})

/** The query matches nothing; the user reads the message and changes the query. */
export const NoResult = meta.story({
  args: { defaultValue: 'weather' },
})
