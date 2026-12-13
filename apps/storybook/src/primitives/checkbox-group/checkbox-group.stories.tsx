import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import { CheckboxGroup } from '@tc96/primitives/checkbox-group'
import { Form } from '@tc96/primitives/form'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  ComposedCheckboxGroup,
  checkboxGroupControlArgs,
  FieldCheckboxGroup,
  NestedPermissions,
} from './checkbox-group-layouts.tsx'

const onValueChange = fn()
const onSubmit = fn()

const meta = {
  args: {
    defaultValue: checkboxGroupControlArgs.defaultValue,
    disabled: false,
    onValueChange,
  },
  beforeEach: () => {
    onValueChange.mockClear()
    onSubmit.mockClear()
  },
  component: CheckboxGroup,
  parameters: { layout: 'centered' },
  render: ({ defaultValue, disabled }) => (
    <ComposedCheckboxGroup
      {...checkboxGroupControlArgs}
      defaultValue={(defaultValue as string[] | undefined) ?? []}
      disabled={disabled ?? checkboxGroupControlArgs.disabled}
      onValueChange={onValueChange}
    />
  ),
  subcomponents: { Checkbox },
  title: 'Primitives/CheckboxGroup',
} satisfies Meta<typeof CheckboxGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('The group is named and holds its items', async () => {
      const group = canvas.getByRole('group', { name: 'Frameworks' })
      await expect(within(group).getAllByRole('checkbox')).toHaveLength(3)
      await expect(
        within(group).getByRole('checkbox', { name: 'Next.js' }),
      ).toBeChecked()
    })

    await step('Clicking reports the whole value', async () => {
      await userEvent.click(canvas.getByRole('checkbox', { name: 'Vite' }))
      await expect(onValueChange).toHaveBeenLastCalledWith(
        ['next', 'vite'],
        expect.anything(),
      )
      await userEvent.click(canvas.getByRole('checkbox', { name: 'Next.js' }))
      await expect(onValueChange).toHaveBeenLastCalledWith(
        ['vite'],
        expect.anything(),
      )
      await expect(onValueChange).toHaveBeenCalledTimes(2)
      await expect(
        canvas.getByRole('checkbox', { name: 'Next.js' }),
      ).not.toBeChecked()
    })

    await step('A label toggles its item', async () => {
      await userEvent.click(canvas.getByText('Astro'))
      await expect(
        canvas.getByRole('checkbox', { name: 'Astro' }),
      ).toBeChecked()
    })
  },
}

export const WithParent: Story = {
  render: () => (
    <ComposedCheckboxGroup
      {...checkboxGroupControlArgs}
      onValueChange={onValueChange}
      parent
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const parent = canvas.getByRole('checkbox', { name: 'Frameworks' })
    const itemNamed = (name: string) => canvas.getByRole('checkbox', { name })
    await expect(parent).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(parent)
    await expect(parent).toHaveAttribute('aria-checked', 'true')
    await expect(onValueChange).toHaveBeenLastCalledWith(
      ['next', 'vite', 'astro'],
      expect.anything(),
    )
    await userEvent.click(parent)
    await expect(parent).toHaveAttribute('aria-checked', 'false')
    await expect(itemNamed('Next.js')).not.toBeChecked()
    await userEvent.click(parent)
    await expect(parent).toHaveAttribute('aria-checked', 'mixed')
    await expect(itemNamed('Next.js')).toBeChecked()
    await expect(itemNamed('Vite')).not.toBeChecked()
  },
}

export const ParentFollowsItems: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedCheckboxGroup
      {...checkboxGroupControlArgs}
      defaultValue={[]}
      parent
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const parent = canvas.getByRole('checkbox', { name: 'Frameworks' })
    await expect(parent).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Next.js' }))
    await expect(parent).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Vite' }))
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Astro' }))
    await expect(parent).toHaveAttribute('aria-checked', 'true')
  },
}

export const ParentSkipsDisabledItem: Story = {
  render: () => (
    <ComposedCheckboxGroup
      {...checkboxGroupControlArgs}
      defaultValue={[]}
      disabledItem
      onValueChange={onValueChange}
      parent
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Frameworks' }))
    await expect(onValueChange).toHaveBeenLastCalledWith(
      ['next', 'vite'],
      expect.anything(),
    )
    await expect(
      canvas.getByRole('checkbox', { name: 'Astro' }),
    ).not.toBeChecked()
  },
}

export const DisabledItem: Story = {
  render: () => (
    <ComposedCheckboxGroup
      {...checkboxGroupControlArgs}
      disabledItem
      onValueChange={onValueChange}
    />
  ),
  play: async ({ canvasElement }) => {
    const astro = within(canvasElement).getByRole('checkbox', {
      name: 'Astro',
    })
    await expect(astro).toHaveAttribute('data-disabled')
    await userEvent.click(astro, { pointerEventsCheck: 0 })
    await expect(astro).toHaveAttribute('aria-checked', 'false')
    await expect(onValueChange).not.toHaveBeenCalled()
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: 'Frameworks' })
    await expect(group).toHaveAttribute('data-disabled')
    for (const checkbox of within(group).getAllByRole('checkbox')) {
      await expect(checkbox).toHaveAttribute('data-disabled')
    }
    const vite = canvas.getByRole('checkbox', { name: 'Vite' })
    await userEvent.click(vite)
    await userEvent.click(canvas.getByText('Vite'))
    await expect(vite).not.toBeChecked()
    await expect(onValueChange).not.toHaveBeenCalled()
  },
}

export const InField: Story = {
  render: () => <FieldCheckboxGroup />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: 'Frameworks' })

    await step('The field label names and describes the group', async () => {
      await expect(group).toHaveAccessibleDescription(
        'Pick every framework your team ships with.',
      )
    })

    await step('The group reports the field state', async () => {
      await expect(group).toHaveAttribute('data-filled')
      await expect(group).not.toHaveAttribute('data-dirty')
      await userEvent.click(canvas.getByRole('checkbox', { name: 'Vite' }))
      await expect(group).toHaveAttribute('data-dirty')
    })
  },
}

export const Nested: Story = {
  render: () => <NestedPermissions />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = (name: string) => canvas.getByRole('checkbox', { name })
    const editor = checkbox('Editor permissions')
    const users = checkbox('Manage users')
    await expect(editor).toHaveAttribute('aria-checked', 'mixed')
    await expect(users).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(checkbox('Create users'))
    await expect(users).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(checkbox('Edit users'))
    await userEvent.click(checkbox('Delete users'))
    await userEvent.click(checkbox('Assign roles'))
    await expect(users).toHaveAttribute('aria-checked', 'true')
    await expect(editor).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(checkbox('Access reports'))
    await expect(editor).toHaveAttribute('aria-checked', 'true')
  },
}

export const SubmitsCheckedValues: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit(
          new FormData(event.currentTarget).getAll('frameworks').map(String),
        )
      }}
    >
      <FieldCheckboxGroup />
      <Button type="submit">Save</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Vite' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(onSubmit).toHaveBeenCalledOnce()
    await expect(onSubmit).toHaveBeenCalledWith(['next', 'vite'])
  },
}

export const KeyboardToggle: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    const next = canvas.getByRole('checkbox', { name: 'Next.js' })
    await expect(next).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(next).not.toBeChecked()
    await userEvent.tab()
    const vite = canvas.getByRole('checkbox', { name: 'Vite' })
    await expect(vite).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(vite).toBeChecked()
  },
}
