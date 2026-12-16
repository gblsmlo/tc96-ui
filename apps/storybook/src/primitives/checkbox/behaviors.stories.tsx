import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import { Form } from '@tc96/primitives/form'
import { Label } from '@tc96/primitives/label'
import { expect, userEvent, within } from 'storybook/test'
import {
  checkboxArgs,
  formValues,
  onCheckedChange,
  onSubmit,
  renderLabelledCheckbox,
  resetCheckboxMocks,
} from './checkbox-fixtures.tsx'
import {
  DescribedCheckbox,
  FieldCheckbox,
  InvalidCheckbox,
} from './checkbox-layouts.tsx'

const meta = {
  args: checkboxArgs,
  beforeEach: resetCheckboxMocks,
  component: Checkbox,
  render: renderLabelledCheckbox,
  tags: ['!autodocs'],
  title: 'Primitives/Checkbox/Behaviors',
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const ClickTogglesAndReportsValue: Story = {
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: 'Label text',
    })
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await expect(checkbox.querySelector('svg')).toBeNull()
    await userEvent.click(checkbox)
    await expect(onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
    await expect(checkbox.querySelector('svg')).not.toBeNull()
    await userEvent.click(checkbox)
    await expect(onCheckedChange).toHaveBeenLastCalledWith(
      false,
      expect.anything(),
    )
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
  },
}

export const WrappingLabelTogglesIt: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })
    await userEvent.click(canvas.getByText('Label text'))
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
  },
}

export const SpaceTogglesIt: Story = {
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')
    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await expect(checkbox.matches(':focus-visible')).toBe(true)
    await userEvent.keyboard(' ')
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
    await userEvent.keyboard(' ')
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
  },
}

export const IndeterminateIsExposedAsMixed: Story = {
  args: { indeterminate: true },
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')
    await expect(checkbox).toHaveAttribute('aria-checked', 'mixed')
  },
}

export const IndeterminateStaysWhileControlled: Story = {
  args: { indeterminate: true },
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')
    await userEvent.click(checkbox)
    await expect(onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(checkbox).toHaveAttribute('aria-checked', 'mixed')
  },
}

export const DisabledIgnoresClicks: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox')
    await expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(checkbox, { pointerEventsCheck: 0 })
    await userEvent.click(canvas.getByText('Label text'))
    await expect(onCheckedChange).not.toHaveBeenCalled()
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await userEvent.tab()
    await expect(checkbox).not.toHaveFocus()
  },
}

export const ReadOnlyIgnoresClickAndSpace: Story = {
  args: { defaultChecked: true, readOnly: true },
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')
    await expect(checkbox).toHaveAttribute('aria-readonly', 'true')
    await userEvent.click(checkbox)
    await userEvent.keyboard(' ')
    await expect(onCheckedChange).not.toHaveBeenCalled()
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
  },
}

export const InvalidStillToggles: Story = {
  render: () => <InvalidCheckbox />,
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: 'Label text',
    })
    await expect(checkbox).toHaveAttribute('aria-invalid', 'true')
    await userEvent.click(checkbox)
    await expect(onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
  },
}

export const DescriptionDescribesTheCheckbox: Story = {
  render: () => <DescribedCheckbox />,
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: 'Label text',
    })
    await expect(checkbox).toHaveAccessibleDescription(
      'Describe what checking the box does.',
    )
  },
}

export const LabelLinkedByIdTogglesIt: Story = {
  render: () => <DescribedCheckbox />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })
    await userEvent.click(canvas.getByText('Label text'))
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
  },
}

export const RequiredFieldBlocksSubmitUntilChecked: Story = {
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit({})
      }}
    >
      <FieldCheckbox required />
      <Button type="submit">Submit</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })
    const submit = canvas.getByRole('button', { name: 'Submit' })
    await userEvent.click(submit)
    await expect(onSubmit).not.toHaveBeenCalled()
    await expect(checkbox).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Check the box to continue.')).toBeVisible()
    await userEvent.click(checkbox)
    await expect(checkbox).not.toHaveAttribute('aria-invalid')
    await userEvent.click(submit)
    await expect(onSubmit).toHaveBeenCalledOnce()
  },
}

export const SubmitsItsValue: Story = {
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => onSubmit(formValues(event))}
    >
      <Label>
        <Checkbox name="newsletter" uncheckedValue="no" value="yes" />
        Label text
      </Label>
      <Button type="submit">Submit</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const submit = canvas.getByRole('button', { name: 'Submit' })
    await userEvent.click(submit)
    await expect(onSubmit).toHaveBeenLastCalledWith({ newsletter: 'no' })
    await userEvent.click(canvas.getByRole('checkbox'))
    await userEvent.click(submit)
    await expect(onSubmit).toHaveBeenLastCalledWith({ newsletter: 'yes' })
  },
}

export const EnterSubmitsForm: Story = {
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => onSubmit(formValues(event))}
    >
      <Label>
        <Checkbox name="newsletter" />
        Label text
      </Label>
      <Button type="submit">Submit</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')
    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(onSubmit).toHaveBeenCalledOnce()
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
  },
}
