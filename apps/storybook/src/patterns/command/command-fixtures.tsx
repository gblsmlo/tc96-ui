import {
  ArrowDownIcon,
  ArrowElbowDownLeftIcon,
  ArrowUpIcon,
} from '@phosphor-icons/react'
import {
  Command,
  CommandCollection,
  CommandCreateHandle,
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
import { Fragment, useState } from 'react'

interface CommandEntry {
  label: string
  shortcut?: string
  value: string
}

interface CommandEntryGroup {
  items: CommandEntry[]
  value: string
}

const commandGroups: CommandEntryGroup[] = [
  {
    items: [
      { label: 'Calendar', value: 'calendar' },
      { label: 'Search emoji', value: 'search-emoji' },
      { label: 'Calculator', value: 'calculator' },
    ],
    value: 'Suggestions',
  },
  {
    items: [
      { label: 'Profile', shortcut: '⌘P', value: 'profile' },
      { label: 'Billing', shortcut: '⌘B', value: 'billing' },
      { label: 'Keyboard shortcuts', shortcut: '⌘/', value: 'shortcuts' },
    ],
    value: 'Settings',
  },
]

const commandEntries: CommandEntry[] = commandGroups.flatMap(
  (group) => group.items,
)

const disabledCommandValue = 'billing'

export interface CommandStoryArgs {
  defaultOpen: boolean
  dialog: boolean
  disabledItem: boolean
  empty: string
  footer: boolean
  groups: boolean
  label: string
  onOpenChange?: (open: boolean) => void
  onRun?: (value: string) => void
  panel: boolean
  placeholder: string
  query: string
  separators: boolean
  shortcuts: boolean
  trigger: string
}

export const commandArgs: CommandStoryArgs = {
  defaultOpen: true,
  dialog: true,
  disabledItem: false,
  empty: 'No results found.',
  footer: true,
  groups: true,
  label: 'Command palette',
  panel: true,
  placeholder: 'Search for apps and commands…',
  query: '',
  separators: true,
  shortcuts: true,
  trigger: 'Open command palette',
}

type CommandContentProps = Omit<
  CommandStoryArgs,
  'defaultOpen' | 'dialog' | 'onOpenChange' | 'trigger'
>

const CommandFooterHints = () => (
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
)

const CommandContent = ({
  disabledItem,
  empty,
  footer,
  groups,
  label,
  onRun,
  panel,
  placeholder,
  query,
  separators,
  shortcuts,
}: Readonly<CommandContentProps>) => {
  const renderItem = (item: CommandEntry) => (
    <CommandItem
      disabled={disabledItem && item.value === disabledCommandValue}
      key={item.value}
      onClick={() => onRun?.(item.value)}
      value={item}
    >
      {item.label}
      {shortcuts && item.shortcut ? (
        <CommandShortcut>{item.shortcut}</CommandShortcut>
      ) : null}
    </CommandItem>
  )

  const results = (
    <>
      {empty ? <CommandEmpty>{empty}</CommandEmpty> : null}
      <CommandList>
        {groups
          ? (group: CommandEntryGroup) => (
              <Fragment key={group.value}>
                <CommandGroup items={group.items}>
                  <CommandGroupLabel>{group.value}</CommandGroupLabel>
                  <CommandCollection>{renderItem}</CommandCollection>
                </CommandGroup>
                {separators ? <CommandSeparator /> : null}
              </Fragment>
            )
          : renderItem}
      </CommandList>
    </>
  )

  return (
    <Command
      defaultValue={query}
      items={groups ? commandGroups : commandEntries}
      key={`${query}-${groups}`}
    >
      <CommandInput aria-label={label} placeholder={placeholder} />
      {panel ? <CommandPanel>{results}</CommandPanel> : results}
      {footer ? <CommandFooterHints /> : null}
    </Command>
  )
}

export const ComposedCommand = ({
  defaultOpen = true,
  dialog,
  onOpenChange,
  trigger,
  ...content
}: Readonly<CommandStoryArgs>) => {
  if (!dialog) {
    return (
      <div className="w-96 max-w-full">
        <CommandContent {...content} />
      </div>
    )
  }

  return (
    <CommandDialog defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <CommandDialogTrigger render={<Button variant="outline" />}>
        {trigger}
      </CommandDialogTrigger>
      <CommandDialogPopup aria-label={content.label}>
        <CommandContent {...content} />
      </CommandDialogPopup>
    </CommandDialog>
  )
}

export const InlineCommand = ({
  disabledItem = false,
  onRun,
  shortcuts = true,
}: {
  disabledItem?: boolean
  onRun?: (value: string) => void
  shortcuts?: boolean
}) => (
  <ComposedCommand
    {...commandArgs}
    dialog={false}
    disabledItem={disabledItem}
    onRun={onRun}
    shortcuts={shortcuts}
  />
)

export const DetachedTriggerCommand = () => {
  const [handle] = useState(() => CommandCreateHandle())
  const { trigger, ...content } = commandArgs

  return (
    <div className="flex flex-col items-center gap-3">
      <CommandDialogTrigger
        handle={handle}
        render={<Button variant="outline" />}
      >
        {trigger}
      </CommandDialogTrigger>
      <CommandDialog defaultOpen handle={handle}>
        <CommandDialogPopup aria-label={content.label}>
          <CommandContent {...content} />
        </CommandDialogPopup>
      </CommandDialog>
    </div>
  )
}
