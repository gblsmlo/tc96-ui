import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Field, FieldDescription, FieldLabel } from '@tc96/primitives/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from '@tc96/primitives/input-group'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'

type AddonAlign = 'block-end' | 'block-start' | 'inline-end' | 'inline-start'

interface ComposedProps {
  align?: AddonAlign
  button?: boolean
  disabled?: boolean
  endText?: string
  icon?: boolean
  invalid?: boolean
  placeholder?: string
  size?: 'default' | 'lg' | 'sm'
  text?: string
  textarea?: boolean
}

const onSearch = fn()

const Composed = ({
  align,
  button = false,
  disabled,
  endText,
  icon = true,
  invalid,
  placeholder = 'Search',
  size,
  text,
  textarea = false,
}: ComposedProps) => {
  const ariaInvalid = invalid ? true : undefined
  return (
    <InputGroup>
      {textarea ? (
        <InputGroupTextarea
          aria-invalid={ariaInvalid}
          aria-label={placeholder}
          disabled={disabled}
          placeholder={placeholder}
          size={size}
        />
      ) : (
        <InputGroupInput
          aria-invalid={ariaInvalid}
          aria-label={placeholder}
          disabled={disabled}
          placeholder={placeholder}
          size={size}
          type="search"
        />
      )}
      {icon || text ? (
        <InputGroupAddon align={align}>
          {icon ? <MagnifyingGlassIcon aria-hidden="true" /> : null}
          {text ? <InputGroupText>{text}</InputGroupText> : null}
        </InputGroupAddon>
      ) : null}
      {endText || button ? (
        <InputGroupAddon align={textarea ? 'block-end' : 'inline-end'}>
          {endText ? <InputGroupText>{endText}</InputGroupText> : null}
          {button ? (
            <Button
              className={textarea ? 'ml-auto' : undefined}
              disabled={disabled}
              onClick={onSearch}
              size="sm"
              variant="secondary"
            >
              Search
            </Button>
          ) : null}
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  )
}

const meta = {
  beforeEach: () => {
    onSearch.mockClear()
  },
  component: InputGroup,
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  subcomponents: {
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
    InputGroupTextarea,
  },
  title: 'Primitives/InputGroup',
} satisfies Meta<typeof InputGroup>

export default meta

type Story = StoryObj<typeof meta>

const groupOf = (element: Element) =>
  element.closest('[data-slot="input-group"]') as Element

export const Default: Story = {
  render: () => <Composed />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('searchbox', {
      name: 'Search',
    })
    await userEvent.type(input, 'coss')
    await expect(input).toHaveValue('coss')
  },
}

export const FocusRingOnGroup: Story = {
  render: () => <Composed />,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector(
      '[data-slot="input-group"]',
    ) as Element
    const input = within(canvasElement).getByRole('searchbox', {
      name: 'Search',
    })
    await expect(getComputedStyle(group).boxShadow).not.toContain(
      '0px 0px 0px 3px',
    )
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(group).boxShadow).toContain('0px 0px 0px 3px'),
    )
  },
}

export const Small: Story = { render: () => <Composed size="sm" /> }

export const Large: Story = { render: () => <Composed size="lg" /> }

export const TextAddon: Story = {
  render: () => <Composed icon={false} text="Text" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('searchbox', { name: 'Search' })
    const start = canvas.getByText('Text').getBoundingClientRect()
    await expect(start.right).toBeLessThanOrEqual(
      input.getBoundingClientRect().left,
    )
  },
}

export const IconAndText: Story = { render: () => <Composed text="Text" /> }

export const EndText: Story = {
  render: () => <Composed endText="Text" icon={false} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('searchbox', { name: 'Search' })
    await expect(input).not.toHaveFocus()
    await userEvent.click(canvas.getByText('Text'))
    await expect(input).toHaveFocus()
  },
}

export const TextOnBothEnds: Story = {
  render: () => <Composed endText="Text" icon={false} text="Text" />,
}

export const WithButton: Story = {
  render: () => <Composed button />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: 'Search' })
    await userEvent.click(button)
    await expect(onSearch).toHaveBeenCalledOnce()
    await expect(button).toHaveFocus()
    await expect(
      canvas.getByRole('searchbox', { name: 'Search' }),
    ).not.toHaveFocus()
  },
}

export const WithTextarea: Story = {
  render: () => <Composed button endText="Text" icon={false} textarea />,
}

export const AlignInlineEnd: Story = {
  render: () => <Composed align="inline-end" />,
}

export const AlignBlockStart: Story = {
  render: () => <Composed align="block-start" />,
}

export const AlignBlockEnd: Story = {
  render: () => <Composed align="block-end" />,
}

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Composed placeholder="Enabled" />
      <Composed disabled placeholder="Disabled" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const enabled = canvas.getByRole('searchbox', { name: 'Enabled' })
    const disabled = canvas.getByRole('searchbox', { name: 'Disabled' })
    await expect(disabled).toHaveAttribute('data-disabled')
    await expect(getComputedStyle(groupOf(disabled)).opacity).toBe('0.64')
    await expect(getComputedStyle(groupOf(enabled)).opacity).toBe('1')
  },
}

export const Invalid: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Composed placeholder="Valid" />
      <Composed invalid placeholder="Invalid" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const valid = canvas.getByRole('searchbox', { name: 'Valid' })
    const invalid = canvas.getByRole('searchbox', { name: 'Invalid' })
    const border = (input: HTMLElement) =>
      getComputedStyle(groupOf(input)).borderTopColor
    await expect(border(invalid)).not.toBe(border(valid))
  },
}

export const InField: Story = {
  render: () => (
    <Field>
      <FieldLabel>Website</FieldLabel>
      <InputGroup>
        <InputGroupInput className="*:[input]:ps-0!" type="text" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>Shown on your public profile.</FieldDescription>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', {
      name: 'Website',
    })
    await expect(input).toHaveAccessibleDescription(
      'Shown on your public profile.',
    )
    await expect(input).not.toHaveAttribute('data-filled')
    await userEvent.type(input, 'acme.com')
    await expect(input).toHaveAttribute('data-focused')
    await expect(input).toHaveAttribute('data-filled')
  },
}

export const NamedGroup: Story = {
  render: () => (
    <InputGroup aria-label="Search the docs">
      <InputGroupInput aria-label="Query" type="search" />
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden="true" />
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Search the docs',
    })
    await expect(group).toHaveAttribute('data-slot', 'input-group')
    await expect(
      within(group).getByRole('searchbox', { name: 'Query' }),
    ).toBeVisible()
  },
}

export const BlockAddonsStack: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Composed
        align="block-start"
        icon={false}
        placeholder="Above"
        text="Text above"
      />
      <Composed
        align="block-end"
        icon={false}
        placeholder="Below"
        text="Text below"
      />
    </div>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const above = canvas.getByText('Text above').getBoundingClientRect()
    const below = canvas.getByText('Text below').getBoundingClientRect()
    const upper = canvas
      .getByRole('searchbox', { name: 'Above' })
      .getBoundingClientRect()
    const lower = canvas
      .getByRole('searchbox', { name: 'Below' })
      .getBoundingClientRect()
    await expect(above.bottom).toBeLessThanOrEqual(upper.top)
    await expect(below.top).toBeGreaterThanOrEqual(lower.bottom)
  },
}
