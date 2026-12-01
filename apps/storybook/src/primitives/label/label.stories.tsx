import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@tc96/ui/checkbox'
import { Input } from '@tc96/ui/input'
import { Label } from '@tc96/ui/label'
import { Radio, RadioGroup } from '@tc96/ui/radio-group'
import { Switch } from '@tc96/ui/switch'
import { useId } from 'react'
import { expect, userEvent, within } from 'storybook/test'

const mobile = { viewport: { isRotated: false, value: 'mobile2' } }
const desktop = { viewport: { isRotated: false, value: 'desktop' } }

const RequiredMarker = () => (
  <span aria-hidden className="text-destructive-foreground">
    *
  </span>
)

const EmailField = ({ required }: { required?: boolean }) => {
  const id = useId()
  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>
        Email
        {required ? <RequiredMarker /> : null}
      </Label>
      <Input
        id={id}
        placeholder="you@example.com"
        required={required}
        type="email"
      />
    </div>
  )
}

const LabelBesideSwitch = () => {
  const id = useId()
  return (
    <div className="flex items-center justify-between gap-4">
      <Label htmlFor={id}>Label text</Label>
      <Switch id={id} />
    </div>
  )
}

const GroupCaption = () => {
  const id = useId()
  return (
    <div className="flex flex-col gap-3">
      <Label id={id} render={<span />}>
        Group caption
      </Label>
      <RadioGroup aria-labelledby={id} defaultValue="one">
        <Label className="font-normal">
          <Radio value="one" />
          Option one
        </Label>
        <Label className="font-normal">
          <Radio value="two" />
          Option two
        </Label>
      </RadioGroup>
    </div>
  )
}

const meta = {
  args: { children: 'Email' },
  component: Label,
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Primitives/Label',
} satisfies Meta<typeof Label>

export default meta

type Story = StoryObj<typeof meta>

const labelOf = (canvasElement: HTMLElement) => {
  const label = canvasElement.querySelector('[data-slot="label"]')
  if (!(label instanceof HTMLElement))
    throw new Error('No element carries data-slot="label".')
  return label
}

export const Default: Story = {
  render: () => <EmailField />,
  play: async ({ canvasElement }) => {
    const label = labelOf(canvasElement)
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox')
    await expect(label.tagName).toBe('LABEL')
    await expect(label).toHaveAttribute('for', input.id)
    await expect(input).toHaveAccessibleName('Email')
    await expect(input).not.toHaveFocus()
    await userEvent.click(canvas.getByText('Email'))
    await expect(input).toHaveFocus()
  },
}

export const WithRequiredMarker: Story = {
  render: () => <EmailField required />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('*')).toBeVisible()
    await expect(canvas.getByRole('textbox')).toHaveAccessibleName('Email')
  },
}

export const AsSpan: Story = {
  render: (args) => {
    const labelId = 'label-as-span'
    return (
      <div className="flex flex-col items-start gap-2">
        <Label {...args} id={labelId} render={<span />} />
        <Input aria-labelledby={labelId} type="email" />
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText('Email')
    await expect(label.tagName).toBe('SPAN')
    await expect(label).toHaveAttribute('data-slot', 'label')
    await expect(label).toHaveClass('inline-flex', 'font-medium')
  },
}

export const WrapsCheckbox: Story = {
  render: () => (
    <Label>
      <Checkbox />
      Label text
    </Label>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox')
    await expect(checkbox).toHaveAccessibleName('Label text')
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(canvas.getByText('Label text'))
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
  },
}

export const BesideSwitch: Story = {
  render: () => <LabelBesideSwitch />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const control = canvas.getByRole('switch', { name: 'Label text' })
    await expect(control).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(canvas.getByText('Label text'))
    await expect(control).toHaveAttribute('aria-checked', 'true')
  },
}

export const GroupCaptionLabel: Story = {
  render: () => <GroupCaption />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('radiogroup'),
    ).toHaveAccessibleName('Group caption')
  },
}

export const ClassNameWins: Story = {
  args: { children: 'Optional details', className: 'text-muted-foreground' },
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const label = labelOf(canvasElement)
    await expect(label).toHaveClass('text-muted-foreground')
    await expect(label).not.toHaveClass('text-foreground')
  },
}

export const LargerTextOnMobile: Story = {
  globals: mobile,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(labelOf(canvasElement))
    await expect(style.fontSize).toBe('16px')
    await expect(style.lineHeight).toBe('18px')
  },
}

export const SmallerTextFromSm: Story = {
  globals: desktop,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(labelOf(canvasElement))
    await expect(style.fontSize).toBe('14px')
    await expect(style.lineHeight).toBe('16px')
  },
}
