import { Button } from '@tc96/primitives/button'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ButtonBeforeNeighbour,
  ButtonVariantRow,
  buttonArgs,
  buttonVariantNames,
  LinkBesideDefaultButton,
} from './button-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Button/Behaviors',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
})

export const CallsOnClickOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const CallsOnClickOnEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const CallsOnClickOnSpace = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <ButtonBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const LoadingIsSkippedByTab = meta.story({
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
})

export const RendersALinkWhenGivenOne = meta.story({
  args: {
    children: 'Open docs',
    render: (props) => <a {...props} href="/docs" />,
  },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'Open docs' })
    await userEvent.tab()
    await expect(link).toHaveFocus()
    link.blur()
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
  },
})

export const LinkVariantTakesNoSidePadding = meta.story({
  render: (args) => <LinkBesideDefaultButton {...args} />,
  play: async ({ canvas }) => {
    const filled = canvas.getByRole('button', { name: 'Save' })
    const link = canvas.getByRole('button', { name: 'Save as a link' })
    await expect(link.getBoundingClientRect().width).toBeLessThan(
      filled.getBoundingClientRect().width,
    )
  },
})

export const KeepsFocusIndicatorInForcedColors = meta.story({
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
})
