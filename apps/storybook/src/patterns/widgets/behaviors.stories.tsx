import { Widget } from '@tc96/patterns'
import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { WidgetCanvas } from './widgets-fixtures.tsx'
import { ReloadingWidget, widgetArgs } from './widgets-harness.tsx'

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

export const RetryGoesFromErrorToLoadingToEmpty = meta.story({
  render: (args) => <ReloadingWidget {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const title = canvas.getByText('Sales')
    await expect(canvas.getByRole('alert')).toBeVisible()
    await expect(canvas.queryByText('closed orders')).not.toBeInTheDocument()

    await userEvent.click(
      canvas.getByRole('button', { name: 'Tentar novamente' }),
    )
    await expect(args.onRetry).toHaveBeenCalledOnce()
    await expect(canvas.getByRole('status')).toHaveAttribute(
      'aria-busy',
      'true',
    )
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument()
    await expect(title).toBeVisible()
    await expect(canvas.getByText('30d')).not.toBeVisible()

    await userEvent.click(
      canvas.getByRole('button', { name: 'Finish loading' }),
    )
    await expect(canvas.getByText('No sales yet')).toBeVisible()
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument()
    await expect(canvas.getByText('30d')).toBeVisible()
  },
})
