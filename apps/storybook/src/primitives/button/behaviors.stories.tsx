import { Button } from '@tc96/primitives/button'
import { expect, fireEvent, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { hasForcedColorsOutline } from '../../test-utils/forced-colors.ts'
import {
  buttonArgs,
  buttonIconSizes,
  buttonTextSizes,
} from './button-fixtures.ts'
import {
  ButtonBeforeNeighbour,
  ButtonThatLoadsOnClick,
  FormWithSubmitButton,
} from './button-harness.tsx'
import { All as AllSizes } from './sizes.stories.tsx'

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
    await expect(canvas.getByRole('status')).toBeVisible()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(args.onClick).toHaveBeenCalledOnce()
    fireEvent.click(canvas.getByRole('button', { name: 'Finish' }))
    await waitFor(() => expect(button).not.toHaveAttribute('aria-disabled'))
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument()
    await expect(button).toHaveFocus()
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
    await expect(link).not.toHaveAttribute('type')
  },
})

export const LinkVariantTakesNoSidePadding = meta.story({
  args: { variant: 'link' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('button', { name: 'Save' })
    const label = document.createRange()
    label.selectNodeContents(link)
    const borders = 2 * link.clientLeft
    await expect(link.getBoundingClientRect().width - borders).toBeCloseTo(
      label.getBoundingClientRect().width,
      0,
    )
  },
})

export const EachSizeIsTallerThanTheOneBefore = meta.story({
  render: () => <AllSizes.Component />,
  play: async ({ canvas }) => {
    for (const sizes of [buttonTextSizes, buttonIconSizes]) {
      const heights = sizes.map(
        (name) =>
          canvas.getByRole('button', { name }).getBoundingClientRect().height,
      )
      await expect(heights).toEqual([...new Set(heights)].sort((a, b) => a - b))
    }
  },
})

export const OnlyTheFocusedHasAnOutlineInForcedColors = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Save' })
    await expect(hasForcedColorsOutline(button)).toBe(false)
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await expect(hasForcedColorsOutline(button)).toBe(true)
  },
})
