import { Widget } from '@tc96/patterns'
import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { WidgetCanvas } from './widgets-fixtures.tsx'
import { widgetArgs } from './widgets-harness.tsx'

const meta = preview.meta({
  args: { ...widgetArgs, onActionSelect: fn(), onRetry: fn() },
  component: Widget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widget/Behaviors',
})

export const SendsTheIdOfTheChosenAction = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'More actions' }))
    const item = await screen.findByRole('menuitem', { name: 'Export' })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await expect(args.onActionSelect).toHaveBeenCalledOnce()
    await expect(args.onActionSelect).toHaveBeenCalledWith('export')
    await waitFor(() =>
      expect(screen.queryByRole('menu')).not.toBeInTheDocument(),
    )
  },
})

export const RetriesFromTheErrorState = meta.story({
  args: { error: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Tentar novamente' }),
    )
    await expect(args.onRetry).toHaveBeenCalledOnce()
  },
})

export const KeepsOnePeriodWhenTheActiveOneIsClicked = meta.story({
  play: async ({ canvas, userEvent }) => {
    const ninetyDays = canvas.getByRole('button', { name: '90d' })
    await userEvent.click(ninetyDays)
    await userEvent.click(ninetyDays)
    await expect(ninetyDays).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByRole('button', { name: '30d' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  },
})
