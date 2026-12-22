import { Alert } from '@tc96/primitives/alert'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  AlertCanvas,
  AlertParts,
  AlertStackedParagraphs,
  alertArgs,
  alertDescription,
  alertSecondParagraph,
  alertTitle,
} from './alert-fixtures.tsx'

type AlertActionArgs = {
  onConfirm?: () => void
  onDismiss?: () => void
}

const meta = preview.type<{ args: AlertActionArgs }>().meta({
  title: 'Primitives/Alert/Behaviors',
  component: Alert,
  tags: ['!autodocs'],
  decorators: [AlertCanvas],
  args: { ...alertArgs },
  argTypes: { children: { control: false } },
})

export const TextStartsAfterTheIcon = meta.story({
  play: async ({ canvas }) => {
    const icon = canvas
      .getByRole('img', { name: 'Note' })
      .getBoundingClientRect()
    await expect(icon.width).toBe(16)
    const title = canvas.getByText(alertTitle).getBoundingClientRect()
    await expect(
      canvas.getByText(alertDescription).getBoundingClientRect().left,
    ).toBe(title.left)
    await expect(title.left).toBeGreaterThan(icon.right)
  },
})

export const TextStartsAtThePaddingWithoutIcon = meta.story({
  args: { children: <AlertParts icon={false} /> },
  play: async ({ canvas }) => {
    const alert = canvas.getByRole('alert').getBoundingClientRect()
    const title = canvas.getByText(alertTitle).getBoundingClientRect()
    await expect(
      canvas.getByText(alertDescription).getBoundingClientRect().left,
    ).toBe(title.left)
    await expect(title.left - alert.left).toBe(15)
  },
})

export const ActionSitsBesideTheText = meta.story({
  args: { children: <AlertParts action /> },
  play: async ({ canvas }) => {
    const action = canvas
      .getByRole('button', { name: 'Dismiss' })
      .getBoundingClientRect()
    const title = canvas.getByText(alertTitle).getBoundingClientRect()
    const text = canvas.getByText(alertDescription).getBoundingClientRect()
    await expect(action.top).toBeGreaterThanOrEqual(title.top)
    await expect(action.bottom).toBeLessThanOrEqual(text.bottom)
    await expect(action.left).toBeGreaterThanOrEqual(text.right)
  },
})

export const ActionButtonsCallTheirOwnHandlers = meta.story({
  args: { onConfirm: fn(), onDismiss: fn() },
  render: ({ onConfirm, onDismiss, ...args }) => (
    <Alert {...args}>
      <AlertParts action onConfirm={onConfirm} onDismiss={onDismiss} />
    </Alert>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Upgrade' }))
    await expect(args.onConfirm).toHaveBeenCalledOnce()
    await expect(args.onDismiss).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Dismiss' }))
    await expect(args.onDismiss).toHaveBeenCalledOnce()
  },
})

export const ActionsDropUnderTheTextOnMobile = meta.story({
  args: { children: <AlertParts action /> },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas }) => {
    const action = canvas
      .getByRole('button', { name: 'Dismiss' })
      .getBoundingClientRect()
    const text = canvas.getByText(alertDescription).getBoundingClientRect()
    await expect(action.left).toBe(text.left)
    await expect(action.top).toBeGreaterThan(text.bottom)
  },
})

export const ParagraphsStackTenPixelsApart = meta.story({
  args: { children: <AlertStackedParagraphs /> },
  play: async ({ canvas }) => {
    const first = canvas.getByText(alertDescription).getBoundingClientRect()
    const second = canvas
      .getByText(alertSecondParagraph)
      .getBoundingClientRect()
    await expect(second.top - first.bottom).toBe(10)
  },
})

export const AnnouncesAsAStatusWhenAsked = meta.story({
  args: { role: 'status' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toBeVisible()
    await expect(canvas.queryByRole('alert')).toBeNull()
  },
})
