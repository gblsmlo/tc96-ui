import type { Meta, StoryObj } from '@storybook/react-vite'
import { Calendar } from '@tc96/primitives/calendar'
import { expect, screen, waitFor } from 'storybook/test'
import {
  AppointmentPicker,
  ComposedCalendar,
  FieldDatePicker,
  PickerCanvas,
  PopoverRangeCalendar,
  PresetsCalendar,
} from './calendar-fixtures.tsx'

const meta = {
  title: 'Primitives/Calendar/Behaviors',
  component: Calendar,
  tags: ['!autodocs'],
  render: (args) => <ComposedCalendar {...args} />,
} satisfies Meta<typeof Calendar>

export default meta

type Story = StoryObj<typeof meta>

export const SelectsTheClickedDay: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Saturday, June 20th, 2026' }),
    )
    await expect(
      canvas.getByRole('button', {
        name: 'Saturday, June 20th, 2026, selected',
      }),
    ).toBeInTheDocument()
  },
}

export const ArrowKeysMoveBetweenDays: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Saturday, June 20th, 2026' }),
    )
    await expect(
      canvas.getByRole('button', {
        name: 'Saturday, June 20th, 2026, selected',
      }),
    ).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(
      canvas.getByRole('button', { name: 'Sunday, June 21st, 2026' }),
    ).toHaveFocus()
  },
}

export const NextMonthButtonShowsTheNextMonth: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Go to the Next Month' }),
    )
    await expect(
      canvas.getByRole('grid', { name: 'July 2026' }),
    ).toBeInTheDocument()
  },
}

export const PresetSelectsItsDay: Story = {
  render: () => <PresetsCalendar />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Last week' }))
    await expect(
      canvas.getByRole('button', { name: 'Friday, June 12th, 2026, selected' }),
    ).toBeInTheDocument()
  },
}

export const PicksARangeFromThePopover: Story = {
  decorators: [PickerCanvas],
  render: () => <PopoverRangeCalendar />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /Pick a date range/ })
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole('button', { name: 'Monday, June 1st, 2026' }),
    )
    await userEvent.click(
      screen.getByRole('button', { name: 'Wednesday, June 3rd, 2026' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull())
    await expect(trigger).toHaveTextContent(' - ')
  },
}

export const PicksADateFromTheField: Story = {
  decorators: [PickerCanvas],
  render: () => <FieldDatePicker />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /Start date/ })
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole('button', { name: 'Monday, June 15th, 2026' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull())
    await expect(trigger).not.toHaveTextContent('Pick a date')
  },
}

export const SelectsAnAvailableTimeSlot: Story = {
  render: () => <AppointmentPicker />,
  play: async ({ canvas, userEvent }) => {
    const slot = canvas.getByRole('button', { name: '10:00' })
    await userEvent.click(slot)
    await expect(slot).toHaveAttribute('aria-pressed', 'true')
  },
}
