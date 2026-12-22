import { NumberField } from '@tc96/primitives/number-field'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedNumberField,
  GuestsNumberField,
  LabeledNumberField,
  type NumberFieldArgs,
  NumberFieldBeforeNeighbour,
  NumberFieldCanvas,
  NumberFieldInField,
  NumberFieldSizeColumn,
  QuantityForm,
  type QuantityFormArgs,
  ScrubbableNumberField,
  numberFieldArgs,
  numberFieldSizes,
} from './number-field-fixtures.tsx'

const meta = preview.type<{ args: NumberFieldArgs }>().meta({
  title: 'Primitives/NumberField/Behaviors',
  component: NumberField,
  tags: ['!autodocs'],
  decorators: [NumberFieldCanvas],
  args: { ...numberFieldArgs, onValueChange: fn(), onValueCommitted: fn() },
  render: (args) => <ComposedNumberField {...args} />,
})

export const IsAnnouncedAsANumberField = meta.story({
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await expect(input).toHaveAttribute('aria-roledescription', 'Number field')
    await expect(input).toHaveAttribute('inputmode', 'numeric')
  },
})

export const ReportsWhyAStepperChangedTheValue = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const increase = canvas.getByRole('button', { name: 'Increase' })
    const decrease = canvas.getByRole('button', { name: 'Decrease' })
    await userEvent.click(increase)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      1,
      expect.objectContaining({ reason: 'increment-press' }),
    )
    await waitFor(() =>
      expect(args.onValueCommitted).toHaveBeenLastCalledWith(
        1,
        expect.objectContaining({ reason: 'increment-press' }),
      ),
    )
    await userEvent.click(decrease)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      0,
      expect.objectContaining({ reason: 'decrement-press' }),
    )
    await waitFor(() =>
      expect(args.onValueCommitted).toHaveBeenLastCalledWith(
        0,
        expect.objectContaining({ reason: 'decrement-press' }),
      ),
    )
  },
})

export const KeepsTheSteppersOutOfTheTabOrder = meta.story({
  render: (args) => <NumberFieldBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const PointsTheSteppersAtItsInput = meta.story({
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    for (const name of ['Decrease', 'Increase'])
      await expect(canvas.getByRole('button', { name })).toHaveAttribute(
        'aria-controls',
        input.id,
      )
  },
})

export const StepsByTheGivenStep = meta.story({
  args: { step: 5 },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    const increase = canvas.getByRole('button', { name: 'Increase' })
    const decrease = canvas.getByRole('button', { name: 'Decrease' })
    await userEvent.click(increase)
    await userEvent.click(increase)
    await expect(input).toHaveValue('10')
    await userEvent.click(decrease)
    await expect(input).toHaveValue('5')
  },
})

export const DisablesTheStepperAtEachBound = meta.story({
  args: { defaultValue: 10, max: 10, min: 9 },
  play: async ({ canvas, userEvent }) => {
    const increase = canvas.getByRole('button', { name: 'Increase' })
    const decrease = canvas.getByRole('button', { name: 'Decrease' })
    await expect(increase).toBeDisabled()
    await expect(decrease).toBeEnabled()
    await userEvent.click(decrease)
    await expect(increase).toBeEnabled()
    await expect(decrease).toBeDisabled()
  },
})

export const ClampsATypedValueOnBlur = meta.story({
  args: { max: 10, min: 0 },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await userEvent.clear(input)
    await userEvent.type(input, '50')
    await expect(input).toHaveValue('50')
    await userEvent.tab()
    await expect(input).toHaveValue('10')
  },
})

export const IgnoresCharactersThatAreNotNumbers = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await userEvent.clear(input)
    await userEvent.type(input, '4a2!')
    await expect(input).toHaveValue('42')
  },
})

export const CommitsATypedValueOnBlur = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await userEvent.clear(input)
    await userEvent.type(input, '42')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      42,
      expect.objectContaining({ reason: 'input-change' }),
    )
    await expect(args.onValueCommitted).not.toHaveBeenCalled()
    await userEvent.tab()
    await expect(args.onValueCommitted).toHaveBeenCalledOnce()
    await expect(args.onValueCommitted).toHaveBeenLastCalledWith(
      42,
      expect.objectContaining({ reason: 'input-blur' }),
    )
  },
})

export const FormatsACurrencyValueOnBlur = meta.story({
  args: {
    format: { currency: 'USD', style: 'currency' },
    label: 'Price',
    locale: 'en-US',
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Price' })
    await expect(input).toHaveValue('$0.00')
    await userEvent.clear(input)
    await userEvent.type(input, '1234.5')
    await expect(input).toHaveValue('1234.5')
    await userEvent.tab()
    await expect(input).toHaveValue('$1,234.50')
  },
})

export const TakesCustomNamesForItsSteppers = meta.story({
  render: (args) => <GuestsNumberField {...args} />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Remove one guest' }),
    ).toBeVisible()
    await expect(
      canvas.queryByRole('button', { name: 'Decrease' }),
    ).not.toBeInTheDocument()
    await expect(
      canvas.getByRole('button', { name: 'Add one guest' }),
    ).toBeVisible()
  },
})

export const TakesItsNameFromALabelWithItsId = meta.story({
  render: (args) => <LabeledNumberField {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await userEvent.click(canvas.getByText('Quantity'))
    await expect(input).toHaveFocus()
  },
})

export const TakesItsNameAndDescriptionFromTheField = meta.story({
  render: (args) => <NumberFieldInField {...args} />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await expect(input).toHaveAccessibleDescription('Between 1 and 100.')
  },
})

export const TakesItsNameFromTheScrubLabel = meta.story({
  render: (args) => <ScrubbableNumberField {...args} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveAccessibleName('Quantity')
  },
})

export const ShowsTheErrorWhenSubmittedEmpty = meta
  .type<{ args: QuantityFormArgs }>()
  .story({
    args: { onAdd: fn() },
    render: (args) => <QuantityForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const input = canvas.getByRole('textbox', { name: 'Quantity' })
      await userEvent.click(canvas.getByRole('button', { name: 'Add to cart' }))
      await waitFor(() => expect(input).toHaveAttribute('aria-invalid', 'true'))
      await expect(args.onAdd).not.toHaveBeenCalled()
      await expect(
        await canvas.findByText('Please enter a quantity from 1 to 100.'),
      ).toBeVisible()
    },
  })

export const SubmitsItsValueUnderTheFieldName = meta
  .type<{ args: QuantityFormArgs }>()
  .story({
    args: { onAdd: fn() },
    render: (args) => <QuantityForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const input = canvas.getByRole('textbox', { name: 'Quantity' })
      await userEvent.type(input, '5')
      await userEvent.click(canvas.getByRole('button', { name: 'Add to cart' }))
      await waitFor(() => expect(args.onAdd).toHaveBeenCalledOnce())
      await expect(args.onAdd).toHaveBeenLastCalledWith('5')
    },
  })

export const GrowsTallerWithEachSize = meta.story({
  render: (args) => <NumberFieldSizeColumn {...args} />,
  play: async ({ canvas }) => {
    const heights = numberFieldSizes.map(
      (size) =>
        canvas.getByRole('textbox', { name: size }).getBoundingClientRect()
          .height,
    )
    await expect(heights).toEqual([...new Set(heights)].sort((a, b) => a - b))
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <NumberFieldBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await expect(input).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const DisabledTurnsOffBothSteppers = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    const increase = canvas.getByRole('button', { name: 'Increase' })
    const decrease = canvas.getByRole('button', { name: 'Decrease' })
    await expect(decrease).toBeDisabled()
    await expect(increase).toBeDisabled()
  },
})

export const ReadOnlyKeepsItsValue = meta.story({
  args: { readOnly: true },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    const increase = canvas.getByRole('button', { name: 'Increase' })
    await expect(input).toHaveAttribute('readonly')
    await userEvent.click(increase)
    await expect(input).toHaveValue('0')
    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('0')
  },
})

export const StepsWithTheArrowKeys = meta.story({
  args: { step: 5 },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('5')
    await userEvent.keyboard('{ArrowDown}')
    await expect(input).toHaveValue('0')
  },
})

export const TakesTheLargeStepWithShift = meta.story({
  args: { step: 5 },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Shift>}{ArrowUp}{/Shift}')
    await expect(input).toHaveValue('10')
  },
})

export const TakesTheSmallStepWithAlt = meta.story({
  args: { step: 5 },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{Alt>}{ArrowUp}{/Alt}')
    await expect(input).toHaveValue('0.1')
  },
})

export const JumpsToTheBoundsWithHomeAndEnd = meta.story({
  args: { defaultValue: 5, max: 10, min: 0 },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(input).toHaveValue('10')
    await userEvent.keyboard('{Home}')
    await expect(input).toHaveValue('0')
  },
})

export const ShowsFocusRingFromKeyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Quantity' })
    const group = canvas.getByRole('group')
    const restingShadow = getComputedStyle(group).boxShadow
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(group).boxShadow).toMatch(/0px 0px 0px 3px/),
    )
    await expect(getComputedStyle(group).boxShadow).not.toBe(restingShadow)
  },
})
