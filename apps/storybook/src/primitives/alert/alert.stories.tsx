import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from '@tc96/primitives/alert'
import { Button } from '@tc96/primitives/button'
import { expect, fn, userEvent, within } from 'storybook/test'
import { AlertCanvas } from './alert-frame.tsx'
import { type AlertVariantName, alertStatusIcons } from './alert-variants.ts'

const title = 'Heads up!'
const description = 'Describe what can be done about it here.'

const onConfirm = fn()
const onDismiss = fn()

interface PartsOptions {
  action?: boolean
  icon?: boolean
}

const StatusIcon = ({ variant }: { variant: AlertVariantName }) => {
  const { icon: Icon, label } = alertStatusIcons[variant]
  return <Icon aria-label={label} role="img" />
}

const parts = (
  variant: AlertVariantName,
  { action = false, icon = true }: PartsOptions = {},
) => (
  <>
    {icon ? <StatusIcon variant={variant} /> : null}
    <AlertTitle>{title}</AlertTitle>
    <AlertDescription>{description}</AlertDescription>
    {action ? (
      <AlertAction>
        <Button onClick={onDismiss} size="sm" variant="ghost">
          Dismiss
        </Button>
        <Button onClick={onConfirm} size="sm">
          Ok
        </Button>
      </AlertAction>
    ) : null}
  </>
)

const meta = {
  args: { children: parts('default'), variant: 'default' },
  argTypes: { children: { control: false } },
  component: Alert,
  decorators: [AlertCanvas],
  parameters: { layout: 'centered' },
  subcomponents: { AlertAction, AlertDescription, AlertTitle },
  title: 'Primitives/Alert',
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

type TintedVariant = Exclude<AlertVariantName, 'default'>

const tintTokens: Record<TintedVariant, string> = {
  error: '--destructive',
  info: '--info',
  success: '--success',
  warning: '--warning',
}

const resolvedInside = (
  host: HTMLElement,
  property: 'backgroundColor' | 'color',
  value: string,
) => {
  const probe = document.createElement('span')
  probe.style[property] = value
  host.append(probe)
  const resolved = getComputedStyle(probe)[property]
  probe.remove()
  return resolved
}

const partsOf = (canvasElement: HTMLElement) => {
  const alert = within(canvasElement).getByRole('alert')
  return {
    action: alert.querySelector('[data-slot="alert-action"]') as HTMLElement,
    alert,
    description: within(alert).getByText(description),
    title: within(alert).getByText(title),
  }
}

const tinted = (variant: TintedVariant): Story => ({
  args: { children: parts(variant), variant },
  play: async ({ canvasElement }) => {
    const alert = within(canvasElement).getByRole('alert')
    const icon = alert.querySelector(':scope > svg') as SVGElement
    const token = `var(${tintTokens[variant]})`
    await expect(getComputedStyle(icon).color).toBe(
      resolvedInside(alert, 'color', token),
    )
    await expect(getComputedStyle(alert).backgroundColor).toBe(
      resolvedInside(
        alert,
        'backgroundColor',
        `color-mix(in oklab, ${token} 4%, transparent)`,
      ),
    )
  },
})

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const { alert, description: text, title: heading } = partsOf(canvasElement)
    await expect(alert).toHaveAttribute('data-slot', 'alert')
    await expect(heading).toHaveAttribute('data-slot', 'alert-title')
    const icon = (
      alert.querySelector(':scope > svg') as SVGElement
    ).getBoundingClientRect()
    await expect(icon.width).toBe(16)
    const titleBox = heading.getBoundingClientRect()
    await expect(titleBox.left).toBeGreaterThan(icon.right)
    await expect(text.getBoundingClientRect().left).toBe(titleBox.left)
  },
}

export const ErrorVariant = tinted('error')

export const InfoVariant = tinted('info')

export const SuccessVariant = tinted('success')

export const WarningVariant = tinted('warning')

export const WithoutIcon: Story = {
  args: { children: parts('default', { icon: false }) },
  play: async ({ canvasElement }) => {
    const { alert, description: text, title: heading } = partsOf(canvasElement)
    await expect(alert.querySelector('svg')).toBeNull()
    const titleBox = heading.getBoundingClientRect()
    await expect(titleBox.left - alert.getBoundingClientRect().left).toBe(15)
    await expect(text.getBoundingClientRect().left).toBe(titleBox.left)
  },
}

export const WithActions: Story = {
  args: { children: parts('default', { action: true }) },
  beforeEach: () => {
    onConfirm.mockClear()
    onDismiss.mockClear()
  },
  play: async ({ canvasElement, step }) => {
    const {
      action,
      alert,
      description: text,
      title: heading,
    } = partsOf(canvasElement)

    await step('The action sits after the text', async () => {
      const actionBox = action.getBoundingClientRect()
      const titleBox = heading.getBoundingClientRect()
      const textBox = text.getBoundingClientRect()
      await expect(actionBox.left).toBeGreaterThanOrEqual(textBox.right)
      await expect(actionBox.top).toBeGreaterThanOrEqual(titleBox.top)
      await expect(actionBox.bottom).toBeLessThanOrEqual(textBox.bottom)
    })

    await step('Each button calls its own handler', async () => {
      await userEvent.click(within(alert).getByRole('button', { name: 'Ok' }))
      await expect(onConfirm).toHaveBeenCalledOnce()
      await expect(onDismiss).not.toHaveBeenCalled()
      await userEvent.click(
        within(alert).getByRole('button', { name: 'Dismiss' }),
      )
      await expect(onDismiss).toHaveBeenCalledOnce()
    })
  },
}

export const ActionsDropUnderTheTextOnMobile: Story = {
  args: { children: parts('default', { action: true }) },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const { action, description: text } = partsOf(canvasElement)
    const actionBox = action.getBoundingClientRect()
    const textBox = text.getBoundingClientRect()
    await expect(actionBox.top).toBeGreaterThan(textBox.bottom)
    await expect(actionBox.left).toBe(textBox.left)
  },
}

export const StackedParagraphs: Story = {
  args: {
    children: (
      <>
        <StatusIcon variant="default" />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>
          <p>Describe what happened here.</p>
          <p>{description}</p>
        </AlertDescription>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = canvas
      .getByText('Describe what happened here.')
      .getBoundingClientRect()
    const second = canvas.getByText(description).getBoundingClientRect()
    await expect(second.top - first.bottom).toBe(10)
  },
}

export const RoleStatus: Story = {
  args: { role: 'status' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('alert')).toBeNull()
    await expect(canvas.getByRole('status')).toHaveAttribute(
      'data-slot',
      'alert',
    )
  },
}
