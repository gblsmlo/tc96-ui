import { Combobox } from '@tc96/primitives/combobox'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ChipsCombobox,
  ComboboxBeforeNeighbour,
  ComboboxCanvas,
  ComboboxInForm,
  ComboboxSizeColumn,
  type ComboboxStoryArgs,
  ComboboxWithRoom,
  ComposedCombobox,
  FieldCombobox,
  GroupedCombobox,
  SearchInPopupCombobox,
  appleAndMango,
  clearLabel,
  comboboxArgs,
  comboboxSizes,
  fieldDescription,
  mango,
  peach,
  searchLabel,
  triggerLabel,
} from './combobox-fixtures.tsx'

const meta = preview.type<{ args: ComboboxStoryArgs }>().meta({
  title: 'Primitives/Combobox/Behaviors',
  component: Combobox,
  tags: ['!autodocs'],
  decorators: [ComboboxCanvas],
  args: { ...comboboxArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedCombobox {...args} />,
})

const { empty, label, placeholder } = comboboxArgs

const optionNames = () =>
  screen.getAllByRole('option').map((option) => option.textContent)

export const FiltersAsYouType = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'an')
    await screen.findByRole('listbox')
    await waitFor(() =>
      expect(optionNames()).toEqual(['Banana', 'Mango', 'Orange']),
    )
    const names = optionNames()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(names).toEqual(['Banana', 'Mango', 'Orange'])
  },
})

export const AnnouncesWhenNothingMatches = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'kiwi')
    await waitFor(() =>
      expect(
        screen.getAllByRole('status').map((status) => status.textContent),
      ).toContain(empty),
    )
    await expect(screen.queryAllByRole('option')).toHaveLength(0)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const MarksTheInputWhileTheListIsEmpty = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.type(input, 'kiwi')
    await waitFor(() => expect(input).toHaveAttribute('data-list-empty'))
    await userEvent.clear(input)
    await userEvent.type(input, 'ap')
    await waitFor(() => expect(input).not.toHaveAttribute('data-list-empty'))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const SelectsWithTheKeyboard = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.type(input, 'pea')
    await screen.findByRole('listbox')
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Peach' })).toHaveAttribute(
        'data-highlighted',
      ),
    )
    await userEvent.keyboard('{Enter}')
    await expect(args.onValueChange).toHaveBeenCalledWith(
      peach,
      expect.objectContaining({ reason: 'item-press' }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(input).toHaveValue('Peach')
  },
})

export const DisabledOptionIgnoresEnter = meta.story({
  args: { disabledOption: 'Peach' },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.type(input, 'pea')
    await screen.findByRole('listbox')
    await userEvent.keyboard('{ArrowDown}')
    const disabled = screen.getByRole('option', { name: 'Peach' })
    await waitFor(() => expect(disabled).toHaveAttribute('data-highlighted'))
    await expect(disabled).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{Enter}')
    await expect(screen.getByRole('listbox')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const GroupsFollowTheFilter = meta.story({
  args: { defaultOpen: true },
  render: (args) => <GroupedCombobox {...args} />,
  play: async ({ canvas, userEvent }) => {
    for (const name of ['Pome fruits', 'Stone fruits', 'Tropical fruits']) {
      await expect(await screen.findByRole('group', { name })).toBeVisible()
    }
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'apple')
    await waitFor(() => expect(optionNames()).toEqual(['Apple']))
    await expect(
      screen.getByRole('group', { name: 'Pome fruits' }),
    ).toBeVisible()
    await expect(
      screen.queryByRole('group', { name: 'Stone fruits' }),
    ).toBeNull()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const MarksTheSelectedOptionAtTheEnd = meta.story({
  args: { defaultOpen: true, defaultValue: mango },
  play: async ({ userEvent }) => {
    const option = await screen.findByRole('option', { name: 'Mango' })
    await expect(option).toHaveAttribute('aria-selected', 'true')
    const text = within(option).getByText('Mango')
    await waitFor(() => expect(option.querySelector('svg')).toBeInTheDocument())
    const mark = option.querySelector('svg') as SVGElement
    const gap =
      mark.getBoundingClientRect().left - text.getBoundingClientRect().right
    await expect(
      screen.getByRole('option', { name: 'Apple' }).querySelector('svg'),
    ).toBeNull()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(gap).toBeGreaterThanOrEqual(0)
  },
})

export const OpensBelowTheInput = meta.story({
  render: (args) => <ComboboxWithRoom {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.click(canvas.getByRole('button', { name: triggerLabel }))
    const listbox = await screen.findByRole('listbox')
    await waitFor(() =>
      expect(listbox.getBoundingClientRect().top).toBeGreaterThanOrEqual(
        input.getBoundingClientRect().bottom,
      ),
    )
    const gap =
      listbox.getBoundingClientRect().top - input.getBoundingClientRect().bottom
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(gap).toBeGreaterThanOrEqual(0)
  },
})

export const OpensFromTrigger = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.click(canvas.getByRole('button', { name: triggerLabel }))
    await screen.findByRole('listbox')
    await expect(input).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
  },
})

export const ClosesOnEscape = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.click(canvas.getByRole('button', { name: triggerLabel }))
    await screen.findByRole('listbox')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await expect(input).toHaveAttribute('aria-expanded', 'false')
  },
})

export const ClearsTheSelection = meta.story({
  args: { defaultValue: mango, showClear: true },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await expect(input).toHaveValue('Mango')
    await userEvent.click(canvas.getByRole('button', { name: clearLabel }))
    await expect(args.onValueChange).toHaveBeenCalledWith(
      null,
      expect.objectContaining({ reason: 'clear-press' }),
    )
    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: clearLabel })).toBeNull(),
    )
    await expect(screen.queryByRole('listbox')).toBeNull()
    await expect(input).toHaveValue('')
  },
})

export const TriggerHidesWhileClearShows = meta.story({
  args: { defaultValue: mango, showClear: true },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: clearLabel })).toBeVisible()
    await expect(
      canvas.queryByRole('button', { name: triggerLabel }),
    ).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: clearLabel }))
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: triggerLabel })).toBeVisible(),
    )
  },
})

export const RemovesAValueFromItsChip = meta.story({
  args: { defaultValue: appleAndMango },
  render: (args) => <ChipsCombobox {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Apple' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      [mango],
      expect.objectContaining({ reason: 'chip-remove-press' }),
    )
    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: 'Remove Apple' })).toBeNull(),
    )
  },
})

export const AddsAChipForEachPickedOption = meta.story({
  args: { defaultValue: appleAndMango },
  render: (args) => <ChipsCombobox {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'peach')
    await userEvent.click(await screen.findByRole('option', { name: 'Peach' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      [...appleAndMango, peach],
      expect.objectContaining({ reason: 'item-press' }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(
      canvas.getByRole('button', { name: 'Remove Peach' }),
    ).toBeVisible()
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <ComboboxBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('combobox', { name: label })).toBeDisabled()
    await expect(
      canvas.getByRole('button', { name: triggerLabel }),
    ).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const TakesItsNameAndDescriptionFromTheField = meta.story({
  render: (args) => <FieldCombobox {...args} />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('combobox', { name: label }),
    ).toHaveAccessibleDescription(fieldDescription)
  },
})

export const SubmitsThePickedValue = meta.story({
  args: { onSubmit: fn() },
  render: (args) => <ComboboxInForm {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'man')
    await userEvent.click(await screen.findByRole('option', { name: 'Mango' }))
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(args.onSubmit).toHaveBeenCalledWith('mango')
  },
})

export const MovesFocusToTheSearchInPopup = meta.story({
  render: (args) => <SearchInPopupCombobox {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: label }))
    const dialog = await screen.findByRole('dialog', { name: label })
    const search = within(dialog).getByRole('combobox', { name: searchLabel })
    await waitFor(() => expect(search).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
})

export const ShowsInTheTriggerTheOptionPickedInPopup = meta.story({
  render: (args) => <SearchInPopupCombobox {...args} />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: label })
    await expect(trigger).toHaveTextContent(placeholder)
    await userEvent.click(trigger)
    const dialog = await screen.findByRole('dialog', { name: label })
    const search = within(dialog).getByRole('combobox', { name: searchLabel })
    await waitFor(() => expect(search).toHaveFocus())
    await userEvent.type(search, 'pea')
    await waitFor(() => expect(optionNames()).toEqual(['Peach', 'Pear']))
    await userEvent.click(screen.getByRole('option', { name: 'Pear' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(trigger).toHaveTextContent('Pear')
  },
})

export const ReturnsFocusToTheTriggerOnEscape = meta.story({
  render: (args) => <SearchInPopupCombobox {...args} />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: label })
    await userEvent.click(trigger)
    const dialog = await screen.findByRole('dialog', { name: label })
    const search = within(dialog).getByRole('combobox', { name: searchLabel })
    await waitFor(() => expect(search).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

export const GrowsTallerWithEachSize = meta.story({
  render: (args) => <ComboboxSizeColumn {...args} />,
  play: async ({ canvas }) => {
    const heights = comboboxSizes.map(
      (size) =>
        canvas
          .getByRole('combobox', { name: `${label} (${size})` })
          .getBoundingClientRect().height,
    )
    await expect(heights).toEqual([...new Set(heights)].sort((a, b) => a - b))
  },
})
