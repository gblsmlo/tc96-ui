import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Form } from '@tc96/primitives/form'
import { Label } from '@tc96/primitives/label'
import { Switch } from '@tc96/primitives/switch'
import type { FormEvent } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import {
  AriaLabelSwitch,
  CardSwitch,
  ComposedSwitch,
  FieldSwitch,
  SwitchAtEnd,
  switchControlArgs,
} from './switch-layouts.tsx'
import { switchSizeClasses } from './switch-variants.ts'

const onCheckedChange = fn()
const onSubmit = fn()

const formValues = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  return { marketing: data.get('marketing') }
}

const thumbOf = (control: HTMLElement) => {
  const thumb = control.querySelector<HTMLElement>('[data-slot="switch-thumb"]')
  if (!thumb) throw new Error('The switch has no thumb')
  return thumb
}

const ringSpread = '0px 0px 0px 3px'

const meta = {
  args: { onCheckedChange },
  beforeEach: () => {
    onCheckedChange.mockClear()
    onSubmit.mockClear()
  },
  component: Switch,
  parameters: { layout: 'centered' },
  render: (args) => (
    <Label>
      <Switch {...args} />
      Label text
    </Label>
  ),
  title: 'Primitives/Switch',
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const control = canvas.getByRole('switch', { name: 'Label text' })

    await step('Clicking toggles and reports the value', async () => {
      await expect(control).toHaveAttribute('aria-checked', 'false')
      await expect(control).toHaveAttribute('data-unchecked')
      await userEvent.click(control)
      await expect(onCheckedChange).toHaveBeenLastCalledWith(
        true,
        expect.anything(),
      )
      await expect(control).toHaveAttribute('aria-checked', 'true')
      await expect(control).toHaveAttribute('data-checked')
      await userEvent.click(control)
      await expect(onCheckedChange).toHaveBeenLastCalledWith(
        false,
        expect.anything(),
      )
      await expect(control).toHaveAttribute('aria-checked', 'false')
    })

    await step('The thumb slides to the end when on', async () => {
      const thumb = thumbOf(control)
      const track = control.getBoundingClientRect()
      const off = thumb.getBoundingClientRect()
      await expect(off.left - track.left).toBeLessThan(track.width / 2)
      await userEvent.click(control)
      await expect(thumb).toHaveAttribute('data-checked')
      await waitFor(() => {
        const on = thumb.getBoundingClientRect()
        expect(on.right).toBeCloseTo(track.right - 1, 0)
        expect(on.left).toBeGreaterThan(off.left)
      })
    })

    await step('The wrapping label names and toggles it', async () => {
      await userEvent.click(canvas.getByText('Label text'))
      await expect(control).toHaveAttribute('aria-checked', 'false')
    })
  },
}

export const Checked: Story = {
  args: { defaultChecked: true },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Switch aria-label="Default size" />
      <Switch aria-label="Custom size" className={switchSizeClasses.small} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const name of ['Default size', 'Custom size']) {
      const control = canvas.getByRole('switch', { name })
      const track = control.getBoundingClientRect()
      const thumb = thumbOf(control).getBoundingClientRect()
      await expect(track.height).toBeCloseTo(thumb.height + 2, 0)
      await expect(track.width).toBeCloseTo(thumb.height * 2 - 2, 0)
    }
  },
}

export const Rtl: Story = {
  render: () => (
    <div dir="rtl">
      <ComposedSwitch {...switchControlArgs} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const control = within(canvasElement).getByRole('switch')
    const thumb = thumbOf(control)
    const track = control.getBoundingClientRect()
    const off = thumb.getBoundingClientRect()
    await expect(off.right).toBeCloseTo(track.right - 1, 0)
    await userEvent.click(control)
    await waitFor(() => {
      const on = thumb.getBoundingClientRect()
      expect(on.left).toBeCloseTo(track.left + 1, 0)
    })
  },
}

export const WithDescription: Story = {
  render: () => (
    <ComposedSwitch
      {...switchControlArgs}
      description="Describe what turning the switch on does."
    />
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const control = canvas.getByRole('switch', { name: 'Label text' })

    await step('The description is linked to the switch itself', async () => {
      const description = canvas.getByText(
        'Describe what turning the switch on does.',
      )
      await expect(control).toHaveAttribute('aria-describedby', description.id)
      await expect(control.parentElement).not.toHaveAttribute(
        'aria-describedby',
      )
    })

    await step('The label linked by id names and toggles it', async () => {
      await userEvent.click(canvas.getByText('Label text'))
      await expect(control).toHaveAttribute('aria-checked', 'true')
    })
  },
}

export const AtEnd: Story = {
  render: () => <SwitchAtEnd />,
}

export const WithoutVisibleLabel: Story = {
  render: () => <AriaLabelSwitch />,
}

export const AsCard: Story = {
  render: () => <CardSwitch />,
}

export const InField: Story = {
  render: () => <FieldSwitch />,
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const control = canvas.getByRole('switch')

    await step('It is announced as disabled', async () => {
      await expect(control).toHaveAttribute('aria-disabled', 'true')
      await expect(control).toHaveAttribute('data-disabled')
    })

    await step('Clicks on the switch or its label do nothing', async () => {
      await userEvent.click(control, { pointerEventsCheck: 0 })
      await userEvent.click(canvas.getByText('Label text'))
      await expect(onCheckedChange).not.toHaveBeenCalled()
      await expect(control).toHaveAttribute('aria-checked', 'false')
    })

    await step('It leaves the tab order', async () => {
      await userEvent.tab()
      await expect(control).not.toHaveFocus()
    })
  },
}

export const ReadOnly: Story = {
  args: { defaultChecked: true, readOnly: true },
  play: async ({ canvasElement, step }) => {
    const control = within(canvasElement).getByRole('switch')

    await step('It is announced as read-only', async () => {
      await expect(control).toHaveAttribute('aria-readonly', 'true')
      await expect(control).toHaveAttribute('data-readonly')
    })

    await step('Clicks keep the value', async () => {
      await userEvent.click(control)
      await expect(onCheckedChange).not.toHaveBeenCalled()
      await expect(control).toHaveAttribute('aria-checked', 'true')
    })

    await step('Keys keep the value', async () => {
      control.blur()
      await userEvent.tab()
      await expect(control).toHaveFocus()
      await userEvent.keyboard(' ')
      await userEvent.keyboard('{Enter}')
      await expect(onCheckedChange).not.toHaveBeenCalled()
      await expect(control).toHaveAttribute('aria-checked', 'true')
    })
  },
}

export const Required: Story = {
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit({})
      }}
    >
      <FieldSwitch required />
      <Button type="submit">Submit</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const control = canvas.getByRole('switch', { name: 'Label text' })
    const submit = canvas.getByRole('button', { name: 'Submit' })
    await expect(control).toHaveAttribute('aria-required', 'true')
    await userEvent.click(submit)
    await expect(onSubmit).not.toHaveBeenCalled()
    await expect(control).toHaveAttribute('aria-invalid', 'true')
    await expect(control).toHaveAttribute('data-invalid')
    await userEvent.click(control)
    await expect(control).not.toHaveAttribute('aria-invalid')
    await userEvent.click(submit)
    await expect(onSubmit).toHaveBeenCalledOnce()
  },
}

export const SubmitsItsValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => onSubmit(formValues(event))}
    >
      <Label>
        <Switch name="marketing" uncheckedValue="no" value="yes" />
        Label text
      </Label>
      <Button type="submit">Submit</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const submit = canvas.getByRole('button', { name: 'Submit' })
    await userEvent.click(submit)
    await expect(onSubmit).toHaveBeenLastCalledWith({ marketing: 'no' })
    await userEvent.click(canvas.getByRole('switch'))
    await userEvent.click(submit)
    await expect(onSubmit).toHaveBeenLastCalledWith({ marketing: 'yes' })
  },
}

export const KeyboardToggle: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const control = within(canvasElement).getByRole('switch')
    await expect(getComputedStyle(control).boxShadow).not.toContain(ringSpread)
    await userEvent.tab()
    await expect(control).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(control).boxShadow).toContain(ringSpread),
    )
    await userEvent.keyboard(' ')
    await expect(control).toHaveAttribute('aria-checked', 'true')
    await userEvent.keyboard('{Enter}')
    await expect(control).toHaveAttribute('aria-checked', 'false')
  },
}
