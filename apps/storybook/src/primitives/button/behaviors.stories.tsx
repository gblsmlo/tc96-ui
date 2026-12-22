import { Button } from '@tc96/primitives/button'
import { expect, fireEvent, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ButtonBeforeNeighbour,
  ButtonThatLoadsOnClick,
  ButtonVariantRow,
  buttonArgs,
  buttonVariantNames,
  FormWithSubmitButton,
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

export const KeepsFocusWhileLoading = meta.story({
  render: (args) => <ButtonThatLoadsOnClick {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: /Save/ })
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await expect(button).toHaveAttribute('aria-disabled', 'true')
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(args.onClick).toHaveBeenCalledOnce()
    fireEvent.click(canvas.getByRole('button', { name: 'Finish' }))
    await waitFor(() => expect(button).not.toHaveAttribute('aria-disabled'))
    await expect(button).toHaveFocus()
  },
})

export const LoadingIsReachedByTab = meta.story({
  args: { loading: true },
  render: (args) => <ButtonBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: /Save/ })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const LoadingIgnoresKeysOfTheCaller = meta.story({
  args: { loading: true, onKeyDown: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: /Save/ })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(args.onKeyDown).not.toHaveBeenCalled()
  },
})

export const LoadingDoesNotSubmitItsForm = meta.story({
  args: { loading: true },
  render: (args) => <FormWithSubmitButton {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), '{Enter}')
    await expect(canvas.getByText('Sent 0 times')).toBeVisible()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: /Save/ })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByText('Sent 0 times')).toBeVisible()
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
