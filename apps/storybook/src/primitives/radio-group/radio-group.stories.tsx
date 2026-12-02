import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/ui/button'
import { Form } from '@tc96/ui/form'
import { Radio, RadioGroup } from '@tc96/ui/radio-group'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  CardRadioGroup,
  ComposedRadioGroup,
  FieldRadioGroup,
  radioGroupControlArgs,
} from './radio-group-layouts.tsx'

const onValueChange = fn()
const onSubmit = fn()

const radioNamed = (canvasElement: HTMLElement, name: string) =>
  within(canvasElement).getByRole('radio', { name })

const meta = {
  args: { defaultValue: 'next', disabled: false, onValueChange },
  beforeEach: () => {
    onValueChange.mockClear()
    onSubmit.mockClear()
  },
  component: RadioGroup,
  parameters: { layout: 'centered' },
  render: ({ defaultValue, disabled }) => (
    <ComposedRadioGroup
      {...radioGroupControlArgs}
      defaultValue={String(defaultValue ?? 'none')}
      disabled={disabled ?? radioGroupControlArgs.disabled}
      onValueChange={onValueChange}
    />
  ),
  subcomponents: { Radio },
  title: 'Primitives/RadioGroup',
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const indicatorOf = (name: string) =>
      radioNamed(canvasElement, name).querySelector(
        '[data-slot="radio-indicator"]',
      )

    await step('Radios are named by their wrapping label', async () => {
      await expect(radioNamed(canvasElement, 'Next.js')).toBeVisible()
      await expect(radioNamed(canvasElement, 'Vite')).toBeVisible()
      await expect(radioNamed(canvasElement, 'Astro')).toBeVisible()
    })

    await step('Clicking the selected radio keeps the value', async () => {
      const next = radioNamed(canvasElement, 'Next.js')
      await userEvent.click(next)
      await expect(next).toBeChecked()
      await expect(onValueChange).not.toHaveBeenCalled()
    })

    await step('Clicking another radio selects it', async () => {
      const vite = radioNamed(canvasElement, 'Vite')
      await userEvent.click(vite)
      await expect(onValueChange).toHaveBeenCalledOnce()
      await expect(onValueChange).toHaveBeenCalledWith(
        'vite',
        expect.anything(),
      )
      await expect(vite).toBeChecked()
      await expect(radioNamed(canvasElement, 'Next.js')).not.toBeChecked()
    })

    await step('The indicator follows the selection', async () => {
      await expect(indicatorOf('Astro')).toBeNull()
      await userEvent.click(radioNamed(canvasElement, 'Astro'))
      await expect(indicatorOf('Astro')).not.toBeNull()
      await expect(radioNamed(canvasElement, 'Astro')).toHaveAttribute(
        'data-checked',
      )
      await expect(radioNamed(canvasElement, 'Vite')).toHaveAttribute(
        'data-unchecked',
      )
    })

    await step('A label selects its radio', async () => {
      await userEvent.click(within(canvasElement).getByText('Vite'))
      await expect(radioNamed(canvasElement, 'Vite')).toBeChecked()
    })
  },
}

export const NoSelection: Story = {
  args: { defaultValue: 'none' },
  play: async ({ canvasElement, step }) => {
    const next = radioNamed(canvasElement, 'Next.js')

    await step('The tab stop lands on the first radio', async () => {
      await userEvent.tab()
      await expect(next).toHaveFocus()
      await expect(next).not.toBeChecked()
    })

    await step('Enter does not select', async () => {
      await userEvent.keyboard('{Enter}')
      await expect(next).not.toBeChecked()
    })

    await step('Space selects', async () => {
      await userEvent.keyboard(' ')
      await expect(next).toBeChecked()
    })
  },
}

export const WithDescription: Story = {
  render: () => <ComposedRadioGroup {...radioGroupControlArgs} description />,
  play: async ({ canvasElement }) => {
    await expect(radioNamed(canvasElement, 'Next.js')).toBeVisible()
    await expect(radioNamed(canvasElement, 'Vite')).toBeVisible()
    await expect(radioNamed(canvasElement, 'Astro')).toBeVisible()
  },
}

export const AsCards: Story = {
  render: () => <CardRadioGroup />,
}

export const Invalid: Story = {
  render: () => <ComposedRadioGroup {...radioGroupControlArgs} invalid />,
}

export const DisabledItem: Story = {
  render: () => (
    <ComposedRadioGroup
      {...radioGroupControlArgs}
      disabledItem
      onValueChange={onValueChange}
    />
  ),
  play: async ({ canvasElement, step }) => {
    const vite = radioNamed(canvasElement, 'Vite')

    await step('The disabled radio ignores clicks', async () => {
      await expect(vite).toHaveAttribute('data-disabled')
      await expect(vite).toHaveAttribute('aria-disabled', 'true')
      await userEvent.click(vite)
      await expect(vite).not.toBeChecked()
      await expect(onValueChange).not.toHaveBeenCalled()
    })

    await step('Arrow keys skip it', async () => {
      const astro = radioNamed(canvasElement, 'Astro')
      await userEvent.tab()
      await userEvent.keyboard('{ArrowDown}')
      await expect(astro).toHaveFocus()
      await expect(astro).toBeChecked()
      await expect(vite).not.toBeChecked()
    })
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, step }) => {
    const vite = radioNamed(canvasElement, 'Vite')

    await step('Every radio is disabled', async () => {
      const group = within(canvasElement).getByRole('radiogroup')
      await expect(group).toHaveAttribute('data-disabled')
      await expect(group).toHaveAttribute('aria-disabled', 'true')
      for (const radio of within(group).getAllByRole('radio')) {
        await expect(radio).toHaveAttribute('data-disabled')
        await expect(radio).toHaveAttribute('aria-disabled', 'true')
      }
    })

    await step('Clicks on a radio or its label do nothing', async () => {
      await userEvent.click(vite)
      await userEvent.click(within(canvasElement).getByText('Vite'))
      await expect(vite).not.toBeChecked()
      await expect(onValueChange).not.toHaveBeenCalled()
    })

    await step('The group keeps its tab stop but ignores arrows', async () => {
      await userEvent.tab()
      await expect(radioNamed(canvasElement, 'Next.js')).toHaveFocus()
      await userEvent.keyboard('{ArrowDown}')
      await expect(radioNamed(canvasElement, 'Next.js')).toBeChecked()
      await expect(vite).not.toBeChecked()
      await expect(onValueChange).not.toHaveBeenCalled()
    })
  },
}

export const ReadOnly: Story = {
  render: () => (
    <ComposedRadioGroup
      {...radioGroupControlArgs}
      onValueChange={onValueChange}
      readOnly
    />
  ),
  play: async ({ canvasElement }) => {
    const astro = radioNamed(canvasElement, 'Astro')
    await expect(within(canvasElement).getByRole('radiogroup')).toHaveAttribute(
      'aria-readonly',
      'true',
    )
    await expect(astro).toHaveAttribute('data-readonly')
    await userEvent.click(astro)
    await expect(astro).not.toBeChecked()
    await expect(radioNamed(canvasElement, 'Next.js')).toBeChecked()
    await expect(onValueChange).not.toHaveBeenCalled()
  },
}

export const ReadOnlyArrowKeys: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedRadioGroup
      {...radioGroupControlArgs}
      onValueChange={onValueChange}
      readOnly
    />
  ),
  play: async ({ canvasElement }) => {
    const vite = radioNamed(canvasElement, 'Vite')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await expect(vite).toHaveFocus()
    await expect(vite).not.toBeChecked()
    await expect(radioNamed(canvasElement, 'Next.js')).toBeChecked()
    await expect(onValueChange).not.toHaveBeenCalled()
  },
}

export const InField: Story = {
  render: () => <FieldRadioGroup />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('The legend names the group', async () => {
      await expect(canvas.getByRole('radiogroup')).toHaveAttribute(
        'aria-labelledby',
        canvas.getByText('Framework').id,
      )
    })

    await step('The field description describes group and radios', async () => {
      const description = 'Pick the framework the project starts on.'
      await expect(canvas.getByRole('radiogroup')).toHaveAccessibleDescription(
        description,
      )
      await expect(
        radioNamed(canvasElement, 'Vite'),
      ).toHaveAccessibleDescription(description)
    })
  },
}

export const Required: Story = {
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit({
          framework: new FormData(event.currentTarget).get('framework'),
        })
      }}
    >
      <FieldRadioGroup required />
      <Button type="submit">Save</Button>
    </Form>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const save = canvas.getByRole('button', { name: 'Save' })
    const error = 'Choose a framework to continue.'

    await step('The group is marked required', async () => {
      await expect(canvas.getByRole('radiogroup')).toHaveAttribute(
        'aria-required',
        'true',
      )
      await expect(canvas.queryByText(error)).toBeNull()
    })

    await step('An empty submit is blocked and flags every radio', async () => {
      await userEvent.click(save)
      await expect(onSubmit).not.toHaveBeenCalled()
      await expect(canvas.getByText(error)).toBeVisible()
      for (const radio of canvas.getAllByRole('radio')) {
        await expect(radio).toHaveAttribute('aria-invalid', 'true')
      }
    })

    await step('Selecting clears the invalid state', async () => {
      await userEvent.click(radioNamed(canvasElement, 'Vite'))
      await expect(radioNamed(canvasElement, 'Next.js')).not.toHaveAttribute(
        'aria-invalid',
      )
    })

    await step('The form submits the selected value', async () => {
      await userEvent.click(save)
      await expect(onSubmit).toHaveBeenCalledOnce()
      await expect(onSubmit).toHaveBeenCalledWith({ framework: 'vite' })
    })
  },
}

export const SubmitsSelectedValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit({
          framework: new FormData(event.currentTarget).get('framework'),
        })
      }}
    >
      <ComposedRadioGroup {...radioGroupControlArgs} name="framework" />
      <Button type="submit">Save</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const save = within(canvasElement).getByRole('button', { name: 'Save' })
    await userEvent.click(save)
    await expect(onSubmit).toHaveBeenLastCalledWith({ framework: 'next' })
    await userEvent.click(radioNamed(canvasElement, 'Astro'))
    await userEvent.click(save)
    await expect(onSubmit).toHaveBeenLastCalledWith({ framework: 'astro' })
  },
}

export const KeyboardTabStop: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: 'vite' },
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(radioNamed(canvasElement, 'Vite')).toHaveFocus()
    await userEvent.tab()
    for (const radio of within(canvasElement).getAllByRole('radio')) {
      await expect(radio).not.toHaveFocus()
    }
  },
}

export const KeyboardArrows: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const next = radioNamed(canvasElement, 'Next.js')
    const vite = radioNamed(canvasElement, 'Vite')
    const astro = radioNamed(canvasElement, 'Astro')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await expect(vite).toHaveFocus()
    await expect(vite).toBeChecked()
    await expect(onValueChange).toHaveBeenLastCalledWith(
      'vite',
      expect.anything(),
    )
    await userEvent.keyboard('{ArrowUp}')
    await expect(next).toHaveFocus()
    await expect(next).toBeChecked()
    await expect(onValueChange).toHaveBeenLastCalledWith(
      'next',
      expect.anything(),
    )
    await userEvent.keyboard('{ArrowUp}')
    await expect(astro).toHaveFocus()
    await expect(astro).toBeChecked()
    await userEvent.keyboard('{ArrowDown}')
    await expect(next).toHaveFocus()
    await expect(next).toBeChecked()
  },
}
