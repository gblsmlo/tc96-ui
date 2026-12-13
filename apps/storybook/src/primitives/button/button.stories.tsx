import { ArrowRightIcon, PlusIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { expect, fn } from 'storybook/test'

const variants = [
  'default',
  'secondary',
  'outline',
  'destructive',
  'destructive-outline',
  'ghost',
  'link',
] as const

const textSizes = ['xs', 'sm', 'default', 'lg', 'xl'] as const
const iconSizes = ['icon-xs', 'icon-sm', 'icon', 'icon-lg', 'icon-xl'] as const

const meta = {
  title: 'Primitives/Button',
  component: Button,
  args: { children: 'Save', onClick: fn() },
  argTypes: {
    variant: { control: 'select', options: variants },
    size: { control: 'select', options: [...textSizes, ...iconSizes] },
    render: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Starts an action. Use a link when the click only navigates.',
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  parameters: {
    controls: {
      include: ['variant', 'size', 'loading', 'disabled', 'children'],
    },
  },
  play: async ({ args, canvas, userEvent, step }) => {
    const button = canvas.getByRole('button', { name: 'Save' })

    await step('Click calls the handler', async () => {
      await userEvent.click(button)
      await expect(args.onClick).toHaveBeenCalledTimes(1)
    })

    await step('Enter and Space call the handler', async () => {
      await expect(button).toHaveFocus()
      await userEvent.keyboard('{Enter}')
      await expect(args.onClick).toHaveBeenCalledTimes(2)
      await userEvent.keyboard(' ')
      await expect(args.onClick).toHaveBeenCalledTimes(3)
    })
  },
}

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {textSizes.map((size) => (
        <Button {...args} key={size} size={size}>
          {size}
        </Button>
      ))}
      {iconSizes.map((size) => (
        <Button {...args} aria-label={`Add (${size})`} key={size} size={size}>
          <PlusIcon />
        </Button>
      ))}
    </div>
  ),
}

export const States: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args}>Default</Button>
      <Button {...args} disabled>
        Disabled
      </Button>
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const enabled = canvas.getByRole('button', { name: 'Default' })
    const disabled = canvas.getByRole('button', { name: 'Disabled' })

    await userEvent.tab()
    await expect(enabled).toHaveFocus()
    await userEvent.tab()
    await expect(disabled).not.toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

export const KeepsFocusIndicatorInForcedColors: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <div className="flex items-center gap-3">
      {variants.map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const forcedColorsOutlines = (element: Element): string[] =>
      [...document.styleSheets]
        .flatMap((sheet) => [...sheet.cssRules])
        .flatMap(function unwrap(rule: CSSRule): CSSRule[] {
          return rule instanceof CSSStyleRule || !('cssRules' in rule)
            ? [rule]
            : [...(rule as CSSGroupingRule).cssRules].flatMap(unwrap)
        })
        .filter(
          (rule): rule is CSSStyleRule =>
            rule instanceof CSSStyleRule && element.matches(rule.selectorText),
        )
        .flatMap((rule) => [...rule.cssRules])
        .filter(
          (rule): rule is CSSMediaRule =>
            rule instanceof CSSMediaRule &&
            rule.conditionText.includes('forced-colors: active'),
        )
        .flatMap((media) => [...media.cssRules])
        .map((rule) => (rule as CSSStyleRule).style.outline)

    for (const variant of variants) {
      await userEvent.tab()
      const button = canvas.getByRole('button', { name: variant })
      await expect(button).toHaveFocus()
      await expect(forcedColorsOutlines(button)).toContain(
        'transparent solid 2px',
      )
    }
  },
}

export const Loading: Story = {
  args: { loading: true },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: /Save/ })

    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute('aria-disabled', 'true')
    await userEvent.tab()
    await expect(button).not.toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

export const AsLink: Story = {
  args: {
    render: (props) => <a {...props} href="/docs" />,
    children: 'Open docs',
  },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'Open docs' })

    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
    await userEvent.tab()
    await expect(link).toHaveFocus()
    link.blur()
  },
}

export const WithIcon: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args}>
        <PlusIcon />
        Icon before
      </Button>
      <Button {...args}>
        Icon after
        <ArrowRightIcon />
      </Button>
    </div>
  ),
}

export const LongText: Story = {
  args: { children: 'Save the changes and notify every member of the team' },
  parameters: {
    docs: {
      description: {
        story: 'The label stays on one line and runs past the container.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 160 }}>
        <Story />
      </div>
    ),
  ],
}
