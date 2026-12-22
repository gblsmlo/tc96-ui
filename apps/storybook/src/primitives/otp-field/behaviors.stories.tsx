import { OTPField } from '@tc96/primitives/otp-field'
import { expect, fn, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedOTPField,
  OTPFieldBeforeNeighbour,
  OTPFieldCanvas,
  OTPFieldSizeColumn,
  RecoveryCodeField,
  ValidationTypeColumn,
  VerifyForm,
  type VerifyFormArgs,
  otpFieldArgs,
  otpFieldSizes,
} from './otp-field-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/OTPField/Behaviors',
  component: OTPField,
  tags: ['!autodocs'],
  decorators: [OTPFieldCanvas],
  args: {
    ...otpFieldArgs,
    onValueChange: fn(),
    onValueComplete: fn(),
    onValueInvalid: fn(),
  },
  render: (args) => <ComposedOTPField {...args} />,
})

const slotsOf = (
  canvas: ReturnType<typeof within>,
  name = 'Verification code',
) =>
  within(canvas.getByRole('group', { name })).getAllByRole<HTMLInputElement>(
    'textbox',
  )

const valuesOf = (slots: HTMLInputElement[]) =>
  slots.map((slot) => slot.value).join('')

export const NamesItsGroupAndEverySlot = meta.story({
  play: async ({ canvas }) => {
    const slots = slotsOf(canvas)
    await expect(slots).toHaveLength(6)
    await expect(slots[0]).toHaveAccessibleName('Verification code')
    await expect(slots[1]).toHaveAccessibleName('Character 2 of 6')
    await expect(slots[5]).toHaveAccessibleName('Character 6 of 6')
  },
})

export const MovesToTheNextSlotOnTyping = meta.story({
  play: async ({ canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await userEvent.click(slots[0] as HTMLElement)
    await userEvent.keyboard('4')
    await expect(slots[0]).toHaveValue('4')
    await waitFor(() => expect(slots[1]).toHaveFocus())
    await userEvent.keyboard('8')
    await expect(slots[1]).toHaveValue('8')
    await waitFor(() => expect(slots[2]).toHaveFocus())
  },
})

export const KeepsFocusOnTheFirstEmptySlot = meta.story({
  play: async ({ canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await userEvent.click(slots[5] as HTMLElement)
    await expect(slots[0]).toHaveFocus()
    await userEvent.keyboard('48')
    await waitFor(() => expect(slots[2]).toHaveFocus())
    await userEvent.click(slots[5] as HTMLElement)
    await expect(slots[2]).toHaveFocus()
  },
})

export const FillsTheSlotsFromAPaste = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await userEvent.click(slots[0] as HTMLElement)
    await userEvent.paste('482 913')
    await expect(valuesOf(slots)).toBe('482913')
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      '482913',
      expect.objectContaining({ reason: 'input-paste' }),
    )
    await waitFor(() => expect(slots[5]).toHaveFocus())
  },
})

export const ErasesThePreviousCharacterOnBackspace = meta.story({
  args: { defaultValue: '482' },
  play: async ({ canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await userEvent.click(slots[3] as HTMLElement)
    await expect(slots[3]).toHaveFocus()
    await userEvent.keyboard('{Backspace}')
    await expect(valuesOf(slots)).toBe('48')
    await waitFor(() => expect(slots[2]).toHaveFocus())
  },
})

export const ClearsTheCodeOnControlBackspace = meta.story({
  args: { defaultValue: '482' },
  play: async ({ canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await userEvent.click(slots[3] as HTMLElement)
    await expect(slots[3]).toHaveFocus()
    await userEvent.keyboard('{Control>}{Backspace}{/Control}')
    await expect(valuesOf(slots)).toBe('')
    await waitFor(() => expect(slots[0]).toHaveFocus())
  },
})

export const MovesBetweenSlotsWithArrowsHomeAndEnd = meta.story({
  args: { defaultValue: '4829' },
  play: async ({ canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await userEvent.click(slots[0] as HTMLElement)
    await userEvent.keyboard('{ArrowRight}')
    await expect(slots[1]).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(slots[4]).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(slots[3]).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(slots[0]).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(slots[0]).toHaveFocus()
  },
})

export const IsASingleTabStop = meta.story({
  args: { defaultValue: '48' },
  render: (args) => <OTPFieldBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await userEvent.tab()
    await expect(slots[2]).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const RejectsLettersByDefault = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await userEvent.click(slots[0] as HTMLElement)
    await userEvent.keyboard('a')
    await expect(valuesOf(slots)).toBe('')
    await expect(args.onValueInvalid).toHaveBeenCalledOnce()
    await expect(args.onValueInvalid).toHaveBeenLastCalledWith(
      'a',
      expect.objectContaining({ reason: 'input-change' }),
    )
    await userEvent.keyboard('4')
    await expect(valuesOf(slots)).toBe('4')
  },
})

export const AcceptsLettersWhenAlphanumeric = meta.story({
  args: { validationType: 'alphanumeric' },
  play: async ({ args, canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await userEvent.click(slots[0] as HTMLElement)
    await userEvent.keyboard('k7-q')
    await expect(args.onValueInvalid).toHaveBeenCalledOnce()
    await expect(args.onValueInvalid).toHaveBeenLastCalledWith(
      '-',
      expect.anything(),
    )
    await expect(valuesOf(slots)).toBe('k7q')
  },
})

export const AsksForTheKeyboardOfItsValidationType = meta.story({
  render: (args) => <ValidationTypeColumn {...args} />,
  play: async ({ canvas }) => {
    for (const slot of slotsOf(canvas, 'Numeric code'))
      await expect(slot).toHaveAttribute('inputmode', 'numeric')
    for (const slot of slotsOf(canvas, 'Alphanumeric code'))
      await expect(slot).toHaveAttribute('inputmode', 'text')
    for (const slot of slotsOf(canvas, 'Free code'))
      await expect(slot).not.toHaveAttribute('inputmode')
  },
})

export const NormalizesThePastedCode = meta.story({
  render: (args) => <RecoveryCodeField {...args} />,
  play: async ({ canvas, userEvent }) => {
    const slots = slotsOf(canvas, 'Recovery code')
    await userEvent.click(slots[0] as HTMLElement)
    await userEvent.paste('k7q2-m9x4')
    await expect(valuesOf(slots)).toBe('K7Q2M9X4')
  },
})

export const ReportsTheCompletedCode = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await userEvent.click(slots[0] as HTMLElement)
    await userEvent.keyboard('48291')
    await expect(args.onValueComplete).not.toHaveBeenCalled()
    await userEvent.keyboard('3')
    await waitFor(() => expect(args.onValueComplete).toHaveBeenCalledOnce())
    await expect(args.onValueChange).toHaveBeenCalledTimes(6)
    await expect(args.onValueComplete).toHaveBeenLastCalledWith(
      '482913',
      expect.objectContaining({ reason: 'input-change' }),
    )
  },
})

export const SubmitsItsFormWhenComplete = meta
  .type<{ args: VerifyFormArgs }>()
  .story({
    args: { onVerify: fn() },
    render: (args) => <VerifyForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const slots = slotsOf(canvas)
      await userEvent.click(slots[0] as HTMLElement)
      await userEvent.keyboard('48291')
      await expect(args.onVerify).not.toHaveBeenCalled()
      await userEvent.keyboard('3')
      await waitFor(() => expect(args.onVerify).toHaveBeenCalledOnce())
      await expect(args.onVerify).toHaveBeenLastCalledWith('482913')
    },
  })

export const HidesItsCharactersWhenMasked = meta.story({
  args: { mask: true },
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByLabelText('Character 2 of 6')
    await userEvent.click(
      canvas.getByLabelText('Verification code', { selector: 'input' }),
    )
    await userEvent.keyboard('48')
    await expect(second).toHaveValue('8')
    await expect(second).toHaveAttribute('type', 'password')
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <OTPFieldBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    for (const slot of slots) await expect(slot).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const ReadOnlyKeepsItsCode = meta.story({
  args: { defaultValue: '4829', readOnly: true },
  play: async ({ args, canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await expect(slots[1]).toHaveAttribute('readonly')
    await userEvent.click(slots[1] as HTMLElement)
    await expect(slots[1]).toHaveFocus()
    await userEvent.keyboard('7{Backspace}{Delete}')
    await userEvent.paste('1111')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(valuesOf(slots)).toBe('4829')
  },
})

export const MarksEverySlotInvalidFromItsField = meta.story({
  render: (args) => <ComposedOTPField {...args} invalid />,
  play: async ({ canvas }) => {
    for (const slot of slotsOf(canvas))
      await expect(slot).toHaveAttribute('aria-invalid', 'true')
  },
})

export const MarksItsFilledSlots = meta.story({
  args: { defaultValue: '48291' },
  play: async ({ canvas }) => {
    await expect(
      slotsOf(canvas).map((slot) => slot.hasAttribute('data-filled')),
    ).toEqual([true, true, true, true, true, false])
  },
})

export const MarksItselfCompleteOnTheLastCharacter = meta.story({
  args: { defaultValue: '48291' },
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole('group', { name: 'Verification code' })
    await expect(group).toHaveAttribute('data-filled')
    await expect(group).not.toHaveAttribute('data-complete')
    await userEvent.click(slotsOf(canvas)[5] as HTMLElement)
    await userEvent.keyboard('3')
    await waitFor(() => expect(group).toHaveAttribute('data-complete'))
  },
})

export const TakesNoCharacterInItsSeparator = meta.story({
  render: (args) => <ComposedOTPField {...args} separator />,
  play: async ({ canvas, userEvent }) => {
    const slots = slotsOf(canvas)
    await expect(canvas.getByRole('separator')).toBeVisible()
    await userEvent.click(slots[0] as HTMLElement)
    await userEvent.keyboard('4829')
    await expect(slots.map((slot) => slot.value)).toEqual([
      '4',
      '8',
      '2',
      '9',
      '',
      '',
    ])
    await waitFor(() => expect(slots[4]).toHaveFocus())
  },
})

export const GrowsTallerWithTheLargeSize = meta.story({
  render: (args) => <OTPFieldSizeColumn {...args} />,
  play: async ({ canvas }) => {
    const [base = 0, large = 0] = otpFieldSizes.map(
      (size) => slotsOf(canvas, size)[0]?.getBoundingClientRect().height,
    )
    await expect(large).toBeGreaterThan(base)
  },
})
