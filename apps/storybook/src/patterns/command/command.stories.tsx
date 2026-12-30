import {
  ArrowDownIcon,
  ArrowElbowDownLeftIcon,
  ArrowUpIcon,
} from '@phosphor-icons/react'
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogBackdrop,
  CommandDialogPopup,
  CommandDialogPortal,
  CommandDialogTrigger,
  CommandDialogViewport,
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
import preview from '../../../.storybook/preview'
import {
  commandControls,
  type CommandEntry,
  type CommandEntryGroup,
  commandGroups,
} from './command-fixtures'

const meta = preview.meta({
  args: { items: commandGroups },
  component: Command,
  parameters: {
    controls: commandControls,
    docs: { story: { height: '480px', inline: false } },
  },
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
  subcomponents: {
    CommandCollection,
    CommandDialog,
    CommandDialogBackdrop,
    CommandDialogPopup,
    CommandDialogPortal,
    CommandDialogTrigger,
    CommandDialogViewport,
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
  },
  tags: ['autodocs'],
  title: 'Patterns/Command',
})

export const Default = meta.story()
