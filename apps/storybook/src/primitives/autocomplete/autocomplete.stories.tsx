import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteStatus,
  AutocompleteTrigger,
} from '@tc96/ui/autocomplete'
import { Button } from '@tc96/ui/button'
import type { FormEvent } from 'react'
import {
  expect,
  fn,
  isInaccessible,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import { autocompleteControlArgs } from './autocomplete-controls.ts'
import { AutocompleteCanvas } from './autocomplete-frame.tsx'
import {
  ComposedAutocomplete,
  FieldAutocomplete,
  GroupedAutocomplete,
  LimitedAutocomplete,
} from './autocomplete-layouts.tsx'
import {
  type AutocompleteSizeName,
  clearLabel,
  triggerLabel,
} from './autocomplete-variants.ts'

const { empty, label } = autocompleteControlArgs

const onSubmit = fn()

const resetSubmit = () => {
  onSubmit.mockClear()
}

const optionNames = () =>
  screen.getAllByRole('option').map((option) => option.textContent)

const closeList = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
}

interface Suggestion {
  label: string
  value: string
}

interface SuggestionGroup {
  items: Suggestion[]
  value: string
}

const _cities: Suggestion[] = [
  { label: 'Berlin', value: 'berlin' },
  { label: 'Lisbon', value: 'lisbon' },
  { label: 'London', value: 'london' },
  { label: 'Madrid', value: 'madrid' },
  { label: 'Porto', value: 'porto' },
  { label: 'São Paulo', value: 'sao-paulo' },
  { label: 'Toronto', value: 'toronto' },
]

const _helpSuggestions: SuggestionGroup[] = [
  {
    items: [
      { label: 'Reset two-factor authentication', value: 'reset-2fa' },
      { label: 'Export invoices as CSV', value: 'export-invoices' },
    ],
    value: 'Recent searches',
  },
  {
    items: [
      { label: 'Change the billing email', value: 'billing-email' },
      { label: 'Invite people to a workspace', value: 'invite-people' },
      { label: 'Move a project to another team', value: 'move-project' },
      { label: 'Set up single sign-on', value: 'sso' },
    ],
    value: 'Articles',
  },
]

const _teammates: Suggestion[] = [
  { label: 'ana.lima@northwind.io', value: 'u-ana' },
  { label: 'bruno.costa@northwind.io', value: 'u-bruno' },
  { label: 'carla.mendes@northwind.io', value: 'u-carla' },
  { label: 'diego.rocha@northwind.io', value: 'u-diego' },
  { label: 'mariana.souza@northwind.io', value: 'u-mariana' },
]

const meta = {
  args: { onOpenChange: fn(), onValueChange: fn() },
  component: Autocomplete,
  decorators: [AutocompleteCanvas],
  parameters: { layout: 'centered' },
  render: ({ onOpenChange, onValueChange }) => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      onOpenChange={onOpenChange}
      onValueChange={onValueChange}
    />
  ),
  subcomponents: {
    AutocompleteClear,
    AutocompleteEmpty,
    AutocompleteGroup,
    AutocompleteGroupLabel,
    AutocompleteInput,
    AutocompleteItem,
    AutocompleteList,
    AutocompletePopup,
    AutocompleteStatus,
    AutocompleteTrigger,
  },
  title: 'Primitives/Autocomplete',
} satisfies Meta<typeof Autocomplete>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const GroupedOptions: Story = {
  render: () => <GroupedAutocomplete />,
}

export const StatusUnderTheList: Story = {
  render: () => <LimitedAutocomplete defaultOpen />,
}

export const InField: Story = {
  render: () => <FieldAutocomplete />,
}

export const FiltersAsYouType: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAutocomplete {...autocompleteControlArgs} />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await expect(input).toHaveAttribute('aria-autocomplete', 'list')
    await userEvent.type(input, 'an')
    await screen.findByRole('listbox')
    await waitFor(() =>
      expect(optionNames()).toEqual(['Banana', 'Mango', 'Orange']),
    )
    await closeList()
  },
}

export const EmptyWhenNothingMatches: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAutocomplete {...autocompleteControlArgs} />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await userEvent.type(input, 'kiwi')
    const status = await screen.findByText(empty)
    await expect(status).toHaveAttribute('role', 'status')
    await expect(screen.queryAllByRole('option')).toHaveLength(0)
    await closeList()
  },
}

export const MarksTheEmptyList: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAutocomplete {...autocompleteControlArgs} />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await userEvent.type(input, 'kiwi')
    await waitFor(() => expect(input).toHaveAttribute('data-list-empty'))
    await userEvent.clear(input)
    await userEvent.type(input, 'ap')
    await waitFor(() => expect(input).not.toHaveAttribute('data-list-empty'))
    await closeList()
  },
}

export const KeepsFreeText: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      onValueChange={onValueChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await userEvent.type(input, 'Kiwi')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'Kiwi',
      expect.objectContaining({ reason: 'input-change' }),
    )
    await closeList()
    await userEvent.tab()
    await expect(input).not.toHaveFocus()
    await expect(input).toHaveValue('Kiwi')
  },
}

export const FillsInputOnSelect: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      onValueChange={onValueChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await userEvent.type(input, 'pea')
    await screen.findByRole('listbox')
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Peach' })).toHaveAttribute(
        'data-highlighted',
      ),
    )
    await userEvent.keyboard('{Enter}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'Peach',
      expect.objectContaining({ reason: 'item-press' }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(input).toHaveValue('Peach')
  },
}

export const ListModeKeepsTypedText: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAutocomplete {...autocompleteControlArgs} />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await userEvent.type(input, 'pea')
    await screen.findByRole('listbox')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Pear' })).toHaveAttribute(
        'data-highlighted',
      ),
    )
    await expect(input).toHaveValue('pea')
    await closeList()
  },
}

export const ClickDoesNotOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await expect(input).toHaveAttribute('aria-expanded', 'false')
    await expect(screen.queryByRole('listbox')).toBeNull()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
  },
}

export const ArrowDownOpens: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await userEvent.click(input)
    await expect(screen.queryByRole('listbox')).toBeNull()
    await userEvent.keyboard('{ArrowDown}')
    await screen.findByRole('listbox')
    await expect(input).toHaveAttribute('aria-expanded', 'true')
    await expect(screen.getAllByRole('option')).toHaveLength(8)
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'list-navigation' }),
    )
    await closeList()
  },
}

export const OpensFromTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      onOpenChange={onOpenChange}
      showTrigger
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.click(canvas.getByRole('button', { name: triggerLabel }))
    await screen.findByRole('listbox')
    await expect(input).toHaveAttribute('aria-expanded', 'true')
    await expect(screen.getAllByRole('option')).toHaveLength(8)
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await closeList()
  },
}

export const ClosesOnEscape: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await userEvent.type(input, 'ap')
    await screen.findByRole('listbox')
    await closeList()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await expect(input).toHaveAttribute('aria-expanded', 'false')
    await expect(input).toHaveValue('ap')
  },
}

export const ClearsText: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      defaultValue="Mango"
      onValueChange={onValueChange}
      showClear
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: label })
    await expect(input).toHaveValue('Mango')
    await userEvent.click(canvas.getByRole('button', { name: clearLabel }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      '',
      expect.objectContaining({ reason: 'clear-press' }),
    )
    await expect(input).toHaveValue('')
    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: clearLabel })).toBeNull(),
    )
  },
}

export const TriggerHidesWhileClearShows: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      defaultValue="Mango"
      showClear
      showTrigger
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvasElement.querySelector(
      '[data-slot="autocomplete-trigger"]',
    )
    await expect(canvas.getByRole('button', { name: clearLabel })).toBeVisible()
    await expect(trigger).not.toBeVisible()
    await userEvent.clear(canvas.getByRole('combobox', { name: label }))
    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: clearLabel })).toBeNull(),
    )
    await expect(trigger).toBeVisible()
    await closeList()
  },
}

export const CompletesInline: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedAutocomplete {...autocompleteControlArgs} mode="both" />
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await expect(input).toHaveAttribute('aria-autocomplete', 'both')
    await userEvent.type(input, 'pea')
    await waitFor(() => expect(optionNames()).toEqual(['Peach', 'Pear']))
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(input).toHaveValue('Peach'))
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(input).toHaveValue('Pear'))
    await expect(optionNames()).toEqual(['Peach', 'Pear'])
    await closeList()
  },
}

export const AutoHighlightsFirstMatch: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onValueChange }) => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      autoHighlight
      onValueChange={onValueChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await userEvent.type(input, 'an')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Banana' })).toHaveAttribute(
        'data-highlighted',
      ),
    )
    await userEvent.keyboard('{Enter}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'Banana',
      expect.objectContaining({ reason: 'item-press' }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(input).toHaveValue('Banana')
  },
}

export const GroupsFollowTheFilter: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <GroupedAutocomplete />,
  play: async ({ canvasElement }) => {
    for (const name of ['Pome fruits', 'Stone fruits', 'Tropical fruits']) {
      await expect(await screen.findByRole('group', { name })).toBeVisible()
    }
    await userEvent.type(
      within(canvasElement).getByRole('combobox', { name: label }),
      'apple',
    )
    await waitFor(() => expect(optionNames()).toEqual(['Apple']))
    await expect(
      screen.getByRole('group', { name: 'Pome fruits' }),
    ).toBeVisible()
    await expect(
      screen.queryByRole('group', { name: 'Stone fruits' }),
    ).toBeNull()
    await closeList()
  },
}

export const LimitsTheList: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAutocomplete {...autocompleteControlArgs} limit={3} />,
  play: async ({ canvasElement }) => {
    await userEvent.type(
      within(canvasElement).getByRole('combobox', { name: label }),
      'a',
    )
    await waitFor(() =>
      expect(optionNames()).toEqual(['Apple', 'Banana', 'Grape']),
    )
    await closeList()
  },
}

export const DisabledStaysClosed: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <ComposedAutocomplete
      {...autocompleteControlArgs}
      disabled
      onOpenChange={onOpenChange}
      showTrigger
    />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: label })
    const trigger = canvas.getByRole('button', { name: triggerLabel })
    await expect(input).toBeDisabled()
    await expect(trigger).toBeDisabled()
    await userEvent.click(trigger, { pointerEventsCheck: 0 })
    await expect(screen.queryByRole('listbox')).toBeNull()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
  },
}

export const NamedByFieldLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <FieldAutocomplete />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await expect(input).toHaveAccessibleDescription(
      'Any fruit, even one not on the list.',
    )
  },
}

export const SubmitsTheText: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSubmit,
  render: () => (
    <form
      className="flex flex-col items-start gap-4"
      onSubmit={(event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        onSubmit(new FormData(event.currentTarget).get('fruit'))
      }}
    >
      <FieldAutocomplete name="fruit" />
      <Button type="submit">Save</Button>
    </form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'man')
    await userEvent.click(await screen.findByRole('option', { name: 'Mango' }))
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(onSubmit).toHaveBeenLastCalledWith('Mango')
    await userEvent.clear(canvas.getByRole('combobox', { name: label }))
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'Kiwi')
    await closeList()
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(onSubmit).toHaveBeenLastCalledWith('Kiwi')
  },
}

const sizeSetsHeight = (
  size: Exclude<AutocompleteSizeName, 'default'>,
  pixels: number,
): Story => ({
  render: () => (
    <ComposedAutocomplete {...autocompleteControlArgs} size={size} />
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await expect(input.closest('[data-slot="input-control"]')).toHaveAttribute(
      'data-size',
      size,
    )
    await expect(input.getBoundingClientRect().height).toBe(pixels)
  },
})

export const DefaultSizeIsThirtyPixels: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedAutocomplete {...autocompleteControlArgs} />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await expect(input.getBoundingClientRect().height).toBe(30)
  },
}

export const Small = sizeSetsHeight('sm', 26)

export const Large = sizeSetsHeight('lg', 34)

export const Invalid: Story = {
  render: () => <ComposedAutocomplete {...autocompleteControlArgs} invalid />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    const control = input.closest('[data-slot="input-control"]') as HTMLElement
    const probe = document.createElement('span')
    probe.style.borderTopColor =
      'color-mix(in oklab, var(--destructive) 36%, transparent)'
    control.append(probe)
    const expected = getComputedStyle(probe).borderTopColor
    probe.remove()
    await expect(getComputedStyle(control).borderTopColor).toBe(expected)
  },
}

export const WithStartAddon: Story = {
  render: () => (
    <ComposedAutocomplete {...autocompleteControlArgs} startAddon />
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    const icon = canvasElement.querySelector('svg') as SVGElement
    await expect(isInaccessible(icon)).toBe(true)
    await expect(getComputedStyle(input).paddingInlineStart).toBe('31px')
    const inputBox = input.getBoundingClientRect()
    const iconBox = icon.getBoundingClientRect()
    await expect(iconBox.left).toBeGreaterThan(inputBox.left)
    await expect(iconBox.right).toBeLessThan(inputBox.left + 31)
  },
}

export const StatusIsAnnounced: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LimitedAutocomplete />,
  play: async ({ canvasElement }) => {
    await userEvent.type(
      within(canvasElement).getByRole('combobox', { name: label }),
      'a',
    )
    await screen.findByRole('listbox')
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="autocomplete-status"]'),
      ).toHaveAttribute('role', 'status'),
    )
    await closeList()
  },
}
