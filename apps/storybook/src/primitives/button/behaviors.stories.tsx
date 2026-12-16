import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { expect, fireEvent } from 'storybook/test'
import {
  buttonArgs,
  disabledArgs,
  loadingArgs,
  variants,
} from './button-fixtures.ts'

const meta = {
  title: 'Primitives/Button/Behaviors',
  component: Button,
  tags: ['!autodocs'],
  args: buttonArgs,
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const ClickCallsOnClick: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const EnterCallsOnClick: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const SpaceCallsOnClick: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const DisabledIgnoresClicks: Story = {
  args: disabledArgs,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Save' })
    await userEvent.tab()
    await expect(button).not.toHaveFocus()
    await fireEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

export const LoadingIgnoresClicks: Story = {
  args: loadingArgs,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: /Save/ })
    await userEvent.tab()
    await expect(button).not.toHaveFocus()
    await fireEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

export const LoadingAnnouncesItself: Story = {
  args: loadingArgs,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: /Save/ })

    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute('aria-disabled', 'true')
    await expect(canvas.getByRole('status', { name: 'Loading' })).toBeVisible()
  },
}

export const RenderedAsLinkKeepsLinkSemantics: Story = {
  args: {
    render: (props) => <a {...props} href="/docs" />,
    children: 'Open docs',
  },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'Open docs' })

    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
    await expect(link).not.toHaveAttribute('type')
    await userEvent.tab()
    await expect(link).toHaveFocus()
    link.blur()
  },
}

export const KeepsFocusIndicatorInForcedColors: Story = {
  tags: ['!dev'],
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
