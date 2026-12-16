import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from '@tc96/primitives/alert'
import type { ComponentProps } from 'react'
import { expect, fn } from 'storybook/test'
import {
  AlertCanvas,
  AlertParts,
  AlertStackedParagraphs,
  alertArgs,
  alertDescription,
  alertSecondParagraph,
  alertTitle,
} from './alert-fixtures.tsx'

type AlertBehaviorArgs = ComponentProps<typeof Alert> & {
  onConfirm?: () => void
  onDismiss?: () => void
}

const meta = {
  title: 'Primitives/Alert/Behaviors',
  component: Alert,
  tags: ['!autodocs'],
  args: { ...alertArgs },
  argTypes: { children: { control: false } },
  decorators: [AlertCanvas],
} satisfies Meta<AlertBehaviorArgs>

export default meta

type Story = StoryObj<AlertBehaviorArgs>

export const TextStartsAfterTheIcon: Story = {
  play: async ({ canvas }) => {
    const icon = canvas
      .getByRole('img', { name: 'Note' })
      .getBoundingClientRect()
    await expect(icon.width).toBe(16)
    const title = canvas.getByText(alertTitle).getBoundingClientRect()
    await expect(title.left).toBeGreaterThan(icon.right)
    await expect(
      canvas.getByText(alertDescription).getBoundingClientRect().left,
    ).toBe(title.left)
  },
}

export const TextStartsAtThePaddingWithoutIcon: Story = {
  args: { children: <AlertParts icon={false} /> },
  play: async ({ canvas }) => {
    const alert = canvas.getByRole('alert').getBoundingClientRect()
    const title = canvas.getByText(alertTitle).getBoundingClientRect()
    await expect(title.left - alert.left).toBe(15)
    await expect(
      canvas.getByText(alertDescription).getBoundingClientRect().left,
    ).toBe(title.left)
  },
}

export const ActionSitsBesideTheText: Story = {
  args: { children: <AlertParts action /> },
  play: async ({ canvas }) => {
    const action = canvas
      .getByRole('button', { name: 'Dismiss' })
      .getBoundingClientRect()
    const title = canvas.getByText(alertTitle).getBoundingClientRect()
    const text = canvas.getByText(alertDescription).getBoundingClientRect()
    await expect(action.left).toBeGreaterThanOrEqual(text.right)
    await expect(action.top).toBeGreaterThanOrEqual(title.top)
    await expect(action.bottom).toBeLessThanOrEqual(text.bottom)
  },
}

export const ActionButtonsCallTheirOwnHandlers: Story = {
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
}

export const ActionsDropUnderTheTextOnMobile: Story = {
  args: { children: <AlertParts action /> },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas }) => {
    const action = canvas
      .getByRole('button', { name: 'Dismiss' })
      .getBoundingClientRect()
    const text = canvas.getByText(alertDescription).getBoundingClientRect()
    await expect(action.top).toBeGreaterThan(text.bottom)
    await expect(action.left).toBe(text.left)
  },
}

export const ParagraphsStackTenPixelsApart: Story = {
  args: { children: <AlertStackedParagraphs /> },
  play: async ({ canvas }) => {
    const first = canvas.getByText(alertDescription).getBoundingClientRect()
    const second = canvas
      .getByText(alertSecondParagraph)
      .getBoundingClientRect()
    await expect(second.top - first.bottom).toBe(10)
  },
}
