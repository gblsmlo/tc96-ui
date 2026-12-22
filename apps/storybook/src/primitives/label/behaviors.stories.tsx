import { Label } from '@tc96/primitives/label'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  CaptionedRadioGroup,
  LabelAroundCheckbox,
  LabelBesideSwitch,
  LabelCanvas,
  LabeledInput,
  labelArgs,
} from './label-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Label/Behaviors',
  component: Label,
  tags: ['!autodocs'],
  decorators: [LabelCanvas],
  args: labelArgs,
  render: (args) => <LabeledInput {...args} />,
})

export const FocusesItsControlOnClick = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(input).not.toHaveFocus()
    await userEvent.click(canvas.getByText('Email'))
    await expect(input).toHaveFocus()
  },
})

export const ChecksTheCheckboxItWraps = meta.story({
  args: { children: 'Send me updates' },
  render: (args) => <LabelAroundCheckbox {...args} />,
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('checkbox', { name: 'Send me updates' })
    await expect(control).not.toBeChecked()
    await userEvent.click(canvas.getByText('Send me updates'))
    await expect(control).toBeChecked()
  },
})

export const TogglesTheSwitchItNames = meta.story({
  args: { children: 'Email updates' },
  render: (args) => <LabelBesideSwitch {...args} />,
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email updates' })
    await expect(control).not.toBeChecked()
    await userEvent.click(canvas.getByText('Email updates'))
    await expect(control).toBeChecked()
  },
})

export const NamesAGroupWhenRenderedAsASpan = meta.story({
  args: { children: 'Summary frequency' },
  render: (args) => <CaptionedRadioGroup {...args} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radiogroup')).toHaveAccessibleName(
      'Summary frequency',
    )
  },
})

export const TakesATallerLineOnAPhone = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Email').getBoundingClientRect().height).toBe(
      18,
    )
  },
})

export const TakesAShorterLineOnADesktop = meta.story({
  globals: { viewport: { isRotated: false, value: 'desktop' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Email').getBoundingClientRect().height).toBe(
      16,
    )
  },
})
