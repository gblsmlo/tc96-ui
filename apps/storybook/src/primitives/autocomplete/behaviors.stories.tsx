import { Autocomplete } from '@tc96/primitives/autocomplete'
import { expect, fn, isInaccessible, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  AutocompleteBeforeNeighbour,
  AutocompleteCanvas,
  AutocompleteInForm,
  AutocompleteSizeColumn,
  autocompleteArgs,
  ComposedAutocomplete,
  type ComposedAutocompleteProps,
  clearLabel,
  FieldAutocomplete,
  fieldDescription,
  GroupedAutocomplete,
  LimitedAutocomplete,
  moreResultsText,
  triggerLabel,
} from './autocomplete-fixtures.tsx'

const meta = preview.type<{ args: ComposedAutocompleteProps }>().meta({
  title: 'Primitives/Autocomplete/Behaviors',
  component: Autocomplete,
  tags: ['!autodocs'],
  decorators: [AutocompleteCanvas],
  args: { ...autocompleteArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedAutocomplete {...args} />,
})

const { empty, label } = autocompleteArgs

const optionNames = () =>
  screen.getAllByRole('option').map((option) => option.textContent)

const statusTexts = () =>
  screen.getAllByRole('status').map((status) => status.textContent)

export const FiltersAsYouType = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'an')
    await screen.findByRole('listbox')
    await waitFor(() =>
      expect(optionNames()).toEqual(['Banana', 'Mango', 'Orange']),
    )
    await expect(optionNames()).toEqual(['Banana', 'Mango', 'Orange'])
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const AnnouncesWhenNothingMatches = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'kiwi')
    await waitFor(() => expect(statusTexts()).toContain(empty))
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
    await expect(input).toHaveAttribute('data-list-empty')
    await userEvent.clear(input)
    await userEvent.type(input, 'ap')
    await waitFor(() => expect(input).not.toHaveAttribute('data-list-empty'))
    const marked = input.hasAttribute('data-list-empty')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(marked).toBe(false)
  },
})

export const KeepsFreeText = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.type(input, 'Kiwi')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'Kiwi',
      expect.objectContaining({ reason: 'input-change' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await userEvent.tab()
    await expect(input).not.toHaveFocus()
    await expect(input).toHaveValue('Kiwi')
  },
})

export const FillsInputOnSelect = meta.story({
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
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'Peach',
      expect.objectContaining({ reason: 'item-press' }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(input).toHaveValue('Peach')
  },
})

export const HighlightingKeepsTheTypedText = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.type(input, 'pea')
    await screen.findByRole('listbox')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'Pear' })).toHaveAttribute(
        'data-highlighted',
      ),
    )
    await expect(input).toHaveValue('pea')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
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
    await expect(args.onValueChange).not.toHaveBeenCalledWith(
      'Peach',
      expect.anything(),
    )
  },
})

export const ClickDoesNotOpen = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await expect(input).toHaveAttribute('aria-expanded', 'false')
    await expect(screen.queryByRole('listbox')).toBeNull()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
  },
})

export const ArrowDownOpens = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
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
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const OpensFromTrigger = meta.story({
  args: { showTrigger: true },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.click(canvas.getByRole('button', { name: triggerLabel }))
    await screen.findByRole('listbox')
    await expect(input).toHaveAttribute('aria-expanded', 'true')
    await expect(screen.getAllByRole('option')).toHaveLength(8)
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const ClosesOnEscape = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.type(input, 'ap')
    await screen.findByRole('listbox')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await expect(input).toHaveAttribute('aria-expanded', 'false')
    await expect(input).toHaveValue('ap')
  },
})

export const ClearsText = meta.story({
  args: { defaultValue: 'Mango', showClear: true },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await expect(input).toHaveValue('Mango')
    await userEvent.click(canvas.getByRole('button', { name: clearLabel }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      '',
      expect.objectContaining({ reason: 'clear-press' }),
    )
    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: clearLabel })).toBeNull(),
    )
    await expect(input).toHaveValue('')
  },
})

export const TriggerHidesWhileClearShows = meta.story({
  args: { defaultValue: 'Mango', showClear: true, showTrigger: true },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: clearLabel })).toBeVisible()
    await expect(
      canvas.queryByRole('button', { name: triggerLabel }),
    ).toBeNull()
    await userEvent.clear(canvas.getByRole('combobox', { name: label }))
    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: clearLabel })).toBeNull(),
    )
    await expect(
      canvas.getByRole('button', { name: triggerLabel }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const CompletesInline = meta.story({
  args: { mode: 'both' },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
    await userEvent.type(input, 'pea')
    await waitFor(() => expect(optionNames()).toEqual(['Peach', 'Pear']))
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(input).toHaveValue('Peach'))
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(input).toHaveValue('Pear'))
    await expect(optionNames()).toEqual(['Peach', 'Pear'])
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const AutoHighlightsFirstMatch = meta.story({
  args: { autoHighlight: true },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: label })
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
})

export const GroupsFollowTheFilter = meta.story({
  args: { defaultOpen: true },
  render: (args) => <GroupedAutocomplete {...args} />,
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

export const LimitsTheList = meta.story({
  args: { limit: 3 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'a')
    await waitFor(() =>
      expect(optionNames()).toEqual(['Apple', 'Banana', 'Grape']),
    )
    await expect(optionNames()).toEqual(['Apple', 'Banana', 'Grape'])
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  },
})

export const AnnouncesHowManyMoreMatch = meta.story({
  render: (args) => <LimitedAutocomplete {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'a')
    await screen.findByRole('listbox')
    await waitFor(() => expect(statusTexts()).toContain(moreResultsText(4)))
    const announced = statusTexts()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(announced).toContain(moreResultsText(4))
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true, showTrigger: true },
  render: (args) => <AutocompleteBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('combobox', { name: label })).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const TakesItsNameAndDescriptionFromTheField = meta.story({
  render: (args) => <FieldAutocomplete {...args} />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('combobox', { name: label }),
    ).toHaveAccessibleDescription(fieldDescription)
  },
})

export const SubmitsThePickedOption = meta.story({
  args: { onSubmit: fn() },
  render: (args) => <AutocompleteInForm {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'man')
    await userEvent.click(await screen.findByRole('option', { name: 'Mango' }))
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Mango')
  },
})

export const SubmitsFreeText = meta.story({
  args: { onSubmit: fn() },
  render: (args) => <AutocompleteInForm {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: label }), 'Kiwi')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(args.onSubmit).toHaveBeenLastCalledWith('Kiwi')
  },
})

export const StartIconIsHiddenFromAssistiveTech = meta.story({
  args: { startAddon: true },
  play: async ({ canvasElement }) => {
    const icon = canvasElement.querySelector('svg') as SVGElement
    await expect(icon).toBeVisible()
    await expect(isInaccessible(icon)).toBe(true)
  },
})

export const EachSizeIsTallerThanTheLast = meta.story({
  render: (args) => <AutocompleteSizeColumn {...args} />,
  play: async ({ canvas }) => {
    const heights = ['sm', 'default', 'lg'].map(
      (size) =>
        canvas
          .getByRole('combobox', { name: `${label} (${size})` })
          .getBoundingClientRect().height,
    )
    await expect(heights[1]).toBeGreaterThan(heights[0] as number)
    await expect(heights[2]).toBeGreaterThan(heights[1] as number)
  },
})
