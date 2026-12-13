import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxClear,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxRow,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
} from '@tc96/primitives/combobox'
import type { FormEvent } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { ComboboxCanvas } from './combobox-frame.tsx'
import {
  ComposedCombobox,
  FieldCombobox,
  GroupedCombobox,
  InputInsidePopupCombobox,
} from './combobox-layouts.tsx'
import {
  type ComboboxOption,
  comboboxControlArgs,
  comboboxOptions,
  comboboxSizeNames,
} from './combobox-variants.ts'

const onOpenChange = fn()
const onValueChange = fn()
const onSubmit = fn()

const { empty, label } = comboboxControlArgs

const optionNames = () =>
  screen.getAllByRole('option').map((option) => option.textContent)

const closeList = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
}

const valuesOf = (selected: unknown) =>
  (Array.isArray(selected) ? selected : selected ? [selected] : []).map(
    (option: ComboboxOption) => option.value,
  )

const optionsNamed = (...values: string[]) =>
  comboboxOptions.filter((option) => values.includes(option.value))

const meta = {
  args: { defaultOpen: false, disabled: false, multiple: false },
  beforeEach: () => {
    onOpenChange.mockClear()
    onValueChange.mockClear()
    onSubmit.mockClear()
  },
  component: Combobox,
  decorators: [ComboboxCanvas],
  parameters: { layout: 'centered' },
  render: ({ defaultOpen, defaultValue, disabled, multiple }) => (
    <ComposedCombobox
      {...comboboxControlArgs}
      defaultValue={valuesOf(defaultValue)}
      disabled={disabled ?? false}
      multiple={multiple ?? false}
      open={defaultOpen ?? false}
    />
  ),
  subcomponents: {
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxClear,
    ComboboxCollection,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxGroupLabel,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
    ComboboxPopup,
    ComboboxRow,
    ComboboxSeparator,
    ComboboxStatus,
    ComboboxTrigger,
    ComboboxValue,
  },
  title: 'Primitives/Combobox',
} satisfies Meta<typeof Combobox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = {
  render: () => <ComposedCombobox {...comboboxControlArgs} size="sm" />,
}

export const Large: Story = {
  render: () => <ComposedCombobox {...comboboxControlArgs} size="lg" />,
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const Invalid: Story = {
  render: () => <ComposedCombobox {...comboboxControlArgs} invalid />,
}

export const Open: Story = {
  args: { defaultOpen: true },
}

export const WithStartAddon: Story = {
  render: () => <ComposedCombobox {...comboboxControlArgs} startAddon />,
}

export const WithClear: Story = {
  render: () => (
    <ComposedCombobox
      {...comboboxControlArgs}
      defaultValue={['mango']}
      showClear
    />
  ),
}

export const WithoutTrigger: Story = {
  render: () => (
    <ComposedCombobox {...comboboxControlArgs} showTrigger={false} />
  ),
}

export const Multiple: Story = {
  args: { defaultValue: optionsNamed('apple', 'mango'), multiple: true },
}

export const WithGroups: Story = {
  render: () => <GroupedCombobox />,
}

export const InputInsidePopup: Story = {
  render: () => <InputInsidePopupCombobox />,
}

export const InField: Story = {
  render: () => <FieldCombobox />,
}

export const FiltersAsYouType: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedCombobox {...comboboxControlArgs} />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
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
  render: () => <ComposedCombobox {...comboboxControlArgs} />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await userEvent.type(input, 'kiwi')
    const status = await screen.findByText(empty)
    await expect(status).toHaveAttribute('role', 'status')
    await expect(status).toHaveAttribute('data-slot', 'combobox-empty')
    await expect(screen.queryAllByRole('option')).toHaveLength(0)
    await expect(screen.getByRole('listbox')).toHaveAttribute('data-empty')
    await expect(input).toHaveAttribute('data-list-empty')
    await closeList()
  },
}

export const SelectsWithKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCombobox {...comboboxControlArgs} onValueChange={onValueChange} />
  ),
  play: async ({ canvasElement }) => {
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
    await expect(onValueChange).toHaveBeenCalledWith(
      { label: 'Peach', value: 'peach' },
      expect.objectContaining({ reason: 'item-press' }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(input).toHaveValue('Peach')
  },
}

export const GroupsFollowTheFilter: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <GroupedCombobox />,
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

export const CheckOnTheRight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCombobox {...comboboxControlArgs} defaultValue={['mango']} open />
  ),
  play: async () => {
    const option = await screen.findByRole('option', { name: 'Mango' })
    await expect(option).toHaveAttribute('aria-selected', 'true')
    await expect(option).toHaveAttribute('data-selected')
    const text = within(option).getByText('Mango').getBoundingClientRect()
    const check = option.querySelector('svg')?.getBoundingClientRect()
    await expect(check?.left).toBeGreaterThan(text.right)
    await expect(
      screen.getByRole('option', { name: 'Apple' }).querySelector('svg'),
    ).toBeNull()
    await closeList()
  },
}

export const OpensFromTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCombobox {...comboboxControlArgs} onOpenChange={onOpenChange} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: label })
    await expect(input).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(canvas.getByRole('button', { name: 'Show options' }))
    await screen.findByRole('listbox')
    await expect(input).toHaveAttribute('aria-expanded', 'true')
    await expect(onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await closeList()
  },
}

export const ClosesOnEscape: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCombobox {...comboboxControlArgs} onOpenChange={onOpenChange} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.click(canvas.getByRole('button', { name: 'Show options' }))
    await screen.findByRole('listbox')
    await closeList()
    await expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await expect(input).toHaveAttribute('aria-expanded', 'false')
  },
}

export const ClearsValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCombobox
      {...comboboxControlArgs}
      defaultValue={['mango']}
      onValueChange={onValueChange}
      showClear
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: label })
    await expect(input).toHaveValue('Mango')
    await expect(
      canvas.queryByRole('button', { name: 'Show options' }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Clear selection' }),
    )
    await expect(onValueChange).toHaveBeenCalledWith(
      null,
      expect.objectContaining({ reason: 'clear-press' }),
    )
    await expect(input).toHaveValue('')
    await waitFor(() =>
      expect(
        canvas.queryByRole('button', { name: 'Clear selection' }),
      ).toBeNull(),
    )
    await expect(
      canvas.getByRole('button', { name: 'Show options' }),
    ).toBeVisible()
    await expect(screen.queryByRole('listbox')).toBeNull()
  },
}

export const ChipsFollowValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCombobox
      {...comboboxControlArgs}
      defaultValue={['apple', 'mango']}
      multiple
      onValueChange={onValueChange}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Apple' }))
    await expect(onValueChange).toHaveBeenLastCalledWith(
      [{ label: 'Mango', value: 'mango' }],
      expect.objectContaining({ reason: 'chip-remove-press' }),
    )
    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: 'Remove Apple' })).toBeNull(),
    )
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'peach')
    const listbox = await screen.findByRole('listbox')
    await expect(listbox).toHaveAttribute('aria-multiselectable', 'true')
    await userEvent.click(screen.getByRole('option', { name: 'Peach' }))
    await expect(onValueChange).toHaveBeenLastCalledWith(
      [
        { label: 'Mango', value: 'mango' },
        { label: 'Peach', value: 'peach' },
      ],
      expect.objectContaining({ reason: 'item-press' }),
    )
    await expect(
      canvas.getByRole('button', { name: 'Remove Peach' }),
    ).toBeVisible()
    await closeList()
  },
}

export const DisabledStaysClosed: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCombobox
      {...comboboxControlArgs}
      disabled
      onOpenChange={onOpenChange}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: label })
    const trigger = canvas.getByRole('button', { name: 'Show options' })
    await expect(input).toBeDisabled()
    await expect(trigger).toBeDisabled()
    await userEvent.click(trigger, { pointerEventsCheck: 0 })
    await expect(screen.queryByRole('listbox')).toBeNull()
    await expect(onOpenChange).not.toHaveBeenCalled()
  },
}

export const NamedByFieldLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <FieldCombobox />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', { name: label })
    await expect(input).toHaveAccessibleDescription(
      'Pick the fruit of the week.',
    )
    await expect(input).toHaveAttribute('data-slot', 'combobox-input')
  },
}

export const SubmitsItsValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <form
      className="flex flex-col items-start gap-4"
      onSubmit={(event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        onSubmit(new FormData(event.currentTarget).get('fruit'))
      }}
    >
      <FieldCombobox name="fruit" />
      <Button type="submit">Save</Button>
    </form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'man')
    await userEvent.click(await screen.findByRole('option', { name: 'Mango' }))
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(onSubmit).toHaveBeenCalledWith('mango')
  },
}

export const SearchInsidePopup: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InputInsidePopupCombobox defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('combobox', { name: label })
    await expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
    await userEvent.click(trigger)
    const dialog = await screen.findByRole('dialog', { name: label })
    const search = within(dialog).getByRole('combobox', {
      name: 'Search fruit',
    })
    await waitFor(() => expect(search).toHaveFocus())
    await userEvent.type(search, 'pea')
    await waitFor(() => expect(optionNames()).toEqual(['Peach', 'Pear']))
    await userEvent.click(screen.getByRole('option', { name: 'Pear' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(trigger).toHaveTextContent('Pear')
  },
}

export const SizesStepUp: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex flex-col gap-3">
      {comboboxSizeNames.map((size) => (
        <ComposedCombobox
          {...comboboxControlArgs}
          key={size}
          label={`Fruit ${size}`}
          size={size}
        />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const heights = comboboxSizeNames.map((size) => {
      const input = within(canvasElement).getByRole('combobox', {
        name: `Fruit ${size}`,
      })
      return input.getBoundingClientRect().height
    })
    const [sm = 0, base = 0, lg = 0] = heights
    await expect(sm).toBeLessThan(base)
    await expect(base).toBeLessThan(lg)
  },
}
