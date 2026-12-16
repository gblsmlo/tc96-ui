import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { expect, fn } from 'storybook/test'
import {
  ButtonBeforeNeighbour,
  ButtonVariantRow,
  buttonArgs,
  buttonVariantNames,
} from './button-fixtures.tsx'

const meta = {
  title: 'Primitives/Button/Behaviors',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const CallsOnClickOnClick: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const CallsOnClickOnEnter: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const CallsOnClickOnSpace: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const DisabledIsSkippedByTab: Story = {
  args: { disabled: true },
  render: (args) => <ButtonBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
}

export const LoadingIsSkippedByTab: Story = {
  args: { loading: true },
  render: (args) => <ButtonBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: /Save/ })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
}

export const RendersALinkWhenGivenOne: Story = {
  args: {
    children: 'Open docs',
    render: (props) => <a {...props} href="/docs" />,
  },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'Open docs' })
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
    await userEvent.tab()
    await expect(link).toHaveFocus()
    link.blur()
  },
}

export const KeepsFocusIndicatorInForcedColors: Story = {
  render: (args) => <ButtonVariantRow {...args} />,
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

    for (const variant of buttonVariantNames) {
      await userEvent.tab()
      const button = canvas.getByRole('button', { name: variant })
      await expect(button).toHaveFocus()
      await expect(forcedColorsOutlines(button)).toContain(
        'transparent solid 2px',
      )
    }
  },
}
