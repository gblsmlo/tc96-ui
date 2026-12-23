import { Calendar } from '@tc96/primitives/calendar'
import { expect, fireEvent, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDatePicker,
  datePickerArgs,
  DatePickerCanvas,
  type DatePickerStoryArgs,
  FieldDatePicker,
  fieldLabel,
  InputDatePicker,
  inputLabel,
  inputTriggerLabel,
  popupLabels,
  sampleDate,
} from './date-picker-fixtures.tsx'

const meta = preview.type<{ args: DatePickerStoryArgs }>().meta({
  title: 'Primitives/DatePicker/Behaviors',
  component: Calendar,
  tags: ['!autodocs'],
  decorators: [DatePickerCanvas],
  args: { ...datePickerArgs, onOpenChange: fn(), onPick: fn() },
  render: (args) => <ComposedDatePicker {...args} />,
})

const { placeholder } = datePickerArgs

const march = (day: number) => new Date(2026, 2, day)

const findPopup = (name = popupLabels.single) =>
  screen.findByRole('dialog', { name })

export const OpensFromTrigger = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: placeholder })
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(trigger)
    const popup = await findPopup()
    await waitFor(() => expect(within(popup).getByRole('grid')).toBeVisible())
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
  },
})

export const MovesFocusIntoTheCalendar = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: placeholder }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const popup = await findPopup()
    await waitFor(() =>
      expect(popup.contains(document.activeElement)).toBe(true),
    )
    const focused = document.activeElement
    const holdsFocus = popup.contains(focused)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(holdsFocus).toBe(true)
  },
})

export const ReturnsFocusToTheTriggerOnEscape = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: placeholder })
    await userEvent.click(trigger)
    await findPopup()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

export const ShowsThePickedDateInTheTrigger = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, canvas, userEvent }) => {
    const popup = await findPopup()
    await expect(
      within(popup).getByRole('grid', { name: 'March 2026' }),
    ).toBeVisible()
    await userEvent.click(
      within(popup).getByRole('button', { name: 'Sunday, March 1st, 2026' }),
    )
    await expect(args.onPick).toHaveBeenCalledWith(march(1))
    await expect(
      within(popup).getByRole('button', {
        name: 'Sunday, March 1st, 2026, selected',
      }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(
      canvas.getByRole('button', { name: 'March 1, 2026' }),
    ).toBeVisible()
  },
})

export const StaysOpenAfterAPick = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, canvas, userEvent }) => {
    const popup = await findPopup()
    await userEvent.click(
      within(popup).getByRole('button', { name: 'Monday, March 2nd, 2026' }),
    )
    const trigger = await canvas.findByRole('button', {
      name: 'March 2, 2026',
      hidden: true,
    })
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(popup).toBeVisible()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
})

export const ClosesOnSelect = meta.story({
  args: { closeOnSelect: true, defaultOpen: true },
  play: async ({ args, canvas, userEvent }) => {
    const popup = await findPopup()
    await userEvent.click(
      within(popup).getByRole('button', { name: 'Tuesday, March 3rd, 2026' }),
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(args.onPick).toHaveBeenCalledWith(march(3))
    await expect(args.onOpenChange).toHaveBeenCalledOnce()
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'imperative-action' }),
    )
    await expect(
      canvas.getByRole('button', { name: 'March 3, 2026' }),
    ).toHaveAttribute('aria-expanded', 'false')
  },
})

export const ShowsTheRangeInTheTrigger = meta.story({
  args: { defaultOpen: true, mode: 'range' },
  play: async ({ args, canvas, userEvent }) => {
    const popup = await findPopup(popupLabels.range)
    const trigger = canvas.getByRole('button', {
      name: 'Mar 12, 2026 - Mar 18, 2026',
      hidden: true,
    })
    await userEvent.click(
      within(popup).getByRole('button', { name: /March 12th, 2026/ }),
    )
    await expect(args.onPick).toHaveBeenLastCalledWith({
      from: march(12),
      to: march(12),
    })
    await expect(trigger).toHaveTextContent('Mar 12, 2026')
    await expect(trigger).not.toHaveTextContent(' - ')
    await userEvent.click(
      within(popup).getByRole('button', { name: /March 15th, 2026/ }),
    )
    await expect(args.onPick).toHaveBeenLastCalledWith({
      from: march(12),
      to: march(15),
    })
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(trigger).toHaveTextContent('Mar 12, 2026 - Mar 15, 2026')
  },
})

export const ClosesOnRangeEnd = meta.story({
  args: { closeOnSelect: true, defaultOpen: true, mode: 'range' },
  play: async ({ args, userEvent }) => {
    const popup = await findPopup(popupLabels.range)
    await userEvent.click(
      within(popup).getByRole('button', { name: /March 12th, 2026/ }),
    )
    await expect(
      within(popup).getByRole('button', {
        name: 'Wednesday, March 18th, 2026',
      }),
    ).toBeVisible()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await userEvent.click(
      within(popup).getByRole('button', { name: /March 15th, 2026/ }),
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'imperative-action' }),
    )
  },
})

export const PresetSelectsItsDate = meta.story({
  args: { defaultOpen: true, presets: true },
  play: async ({ args, canvas, userEvent }) => {
    const popup = await findPopup()
    await expect(
      within(popup).getByRole('grid', { name: 'March 2026' }),
    ).toBeVisible()
    await userEvent.click(
      within(popup).getByRole('button', { name: 'In a week' }),
    )
    await expect(
      await within(popup).findByRole('grid', { name: 'April 2026' }),
    ).toBeVisible()
    await expect(
      within(popup).getByRole('button', {
        name: 'Friday, April 3rd, 2026, selected',
      }),
    ).toBeVisible()
    await expect(args.onPick).toHaveBeenCalledOnce()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(
      canvas.getByRole('button', { name: 'April 3, 2026' }),
    ).toBeVisible()
  },
})

export const DisabledDayIsNotPicked = meta.story({
  args: { defaultOpen: true, disabled: { before: sampleDate } },
  play: async ({ args, canvas, userEvent }) => {
    const popup = await findPopup()
    const day = within(popup).getByRole('button', {
      name: 'Monday, March 2nd, 2026',
    })
    await expect(day).toBeDisabled()
    await fireEvent.click(day)
    await userEvent.click(
      within(popup).getByRole('button', { name: 'Monday, March 16th, 2026' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(
      canvas.getByRole('button', { name: 'March 16, 2026' }),
    ).toBeVisible()
    await expect(args.onPick).toHaveBeenCalledOnce()
    await expect(args.onPick).toHaveBeenCalledWith(march(16))
  },
})

export const DropdownsJumpToAMonth = meta.story({
  args: { captionLayout: 'dropdown', defaultOpen: true },
  play: async ({ userEvent }) => {
    const popup = await findPopup()
    await userEvent.selectOptions(
      within(popup).getByRole('combobox', { name: 'Choose the Year' }),
      '2000',
    )
    await userEvent.selectOptions(
      within(popup).getByRole('combobox', { name: 'Choose the Month' }),
      '0',
    )
    await expect(
      await within(popup).findByRole('grid', { name: 'January 2000' }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
})

export const SelectsTheTypedDateInTheCalendar = meta.story({
  render: (args) => <InputDatePicker {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText(inputLabel), '2026-07-09')
    await userEvent.click(
      canvas.getByRole('button', { name: inputTriggerLabel }),
    )
    const popup = await findPopup()
    await waitFor(() =>
      expect(
        within(popup).getByRole('grid', { name: 'July 2026' }),
      ).toBeVisible(),
    )
    await expect(
      within(popup).getByRole('button', {
        name: 'Thursday, July 9th, 2026, selected',
      }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
})

export const WritesThePickedDayInTheInput = meta.story({
  render: (args) => <InputDatePicker {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: inputTriggerLabel }),
    )
    const popup = await findPopup()
    await userEvent.click(
      within(popup).getByRole('button', { name: 'Monday, March 16th, 2026' }),
    )
    await expect(args.onPick).toHaveBeenCalledWith(march(16))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(canvas.getByLabelText(inputLabel)).toHaveValue('2026-03-16')
  },
})

export const TakesItsNameFromTheFieldLabel = meta.story({
  args: { initialDate: sampleDate },
  render: (args) => <FieldDatePicker {...args} />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: fieldLabel }),
    ).toHaveTextContent('March 12, 2026')
  },
})
