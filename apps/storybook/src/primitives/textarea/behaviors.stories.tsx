import { Textarea } from '@tc96/primitives/textarea'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  DisabledFieldBeforeNeighbour,
  LabeledTextarea,
  SupportForm,
  type SupportFormArgs,
  TextareaBeforeNeighbour,
  TextareaBesideDefault,
  TextareaCanvas,
  TextareaInBlurField,
  TextareaInField,
  TextareaSizeColumn,
  textareaArgs,
  textareaSizes,
} from './textarea-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Textarea/Behaviors',
  component: Textarea,
  tags: ['!autodocs'],
  decorators: [TextareaCanvas],
  args: { ...textareaArgs, onChange: fn() },
})

const heightOf = (element: HTMLElement) =>
  element.getBoundingClientRect().height

export const ReportsWhatIsTyped = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const textarea = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(textarea, 'Hello')
    await expect(args.onChange).toHaveBeenCalledTimes(5)
    await expect(textarea).toHaveValue('Hello')
  },
})

export const GrowsAndShrinksWithItsContent = meta.story({
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole('textbox', { name: 'Message' })
    const emptyHeight = heightOf(textarea)
    await userEvent.type(textarea, 'One{Enter}Two{Enter}Three{Enter}Four')
    await waitFor(() => expect(heightOf(textarea)).toBeGreaterThan(emptyHeight))
    await userEvent.clear(textarea)
    await waitFor(() => expect(heightOf(textarea)).toBe(emptyHeight))
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <TextareaBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const IsDisabledByItsField = meta.story({
  args: { 'aria-label': undefined },
  render: (args) => <DisabledFieldBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('textbox', { name: 'Message' }),
    ).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const FocusesFromItsLabel = meta.story({
  args: { 'aria-label': undefined },
  render: (args) => <LabeledTextarea {...args} />,
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.click(canvas.getByText('Message'))
    await expect(textarea).toHaveFocus()
  },
})

export const TakesItsNameAndDescriptionFromTheField = meta.story({
  args: { 'aria-label': undefined },
  render: (args) => <TextareaInField {...args} />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: 'Message' }),
    ).toHaveAccessibleDescription('Say what you expected to happen.')
  },
})

export const ShowsTheErrorWhenSubmittedEmpty = meta
  .type<{ args: SupportFormArgs }>()
  .story({
    args: { 'aria-label': undefined, onSend: fn() },
    render: (args) => <SupportForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const textarea = canvas.getByRole('textbox', { name: 'Message' })
      await expect(textarea).not.toHaveAttribute('aria-invalid')
      await userEvent.click(
        canvas.getByRole('button', { name: 'Send message' }),
      )
      await waitFor(() =>
        expect(textarea).toHaveAttribute('aria-invalid', 'true'),
      )
      await expect(args.onSend).not.toHaveBeenCalled()
      await expect(
        await canvas.findByText('Please describe the problem.'),
      ).toBeVisible()
    },
  })

export const AddsALineOnEnterWithoutSubmitting = meta
  .type<{ args: SupportFormArgs }>()
  .story({
    args: { 'aria-label': undefined, onSend: fn() },
    render: (args) => <SupportForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const textarea = canvas.getByRole('textbox', { name: 'Message' })
      await userEvent.type(textarea, 'First line{Enter}Second line{Enter}')
      await expect(textarea).toHaveValue('First line\nSecond line\n')
      await expect(
        canvas.queryByText('Please describe the problem.'),
      ).not.toBeInTheDocument()
      await expect(args.onSend).not.toHaveBeenCalled()
    },
  })

export const SubmitsItsValueWithTheForm = meta
  .type<{ args: SupportFormArgs }>()
  .story({
    args: { 'aria-label': undefined, onSend: fn() },
    render: (args) => <SupportForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      await userEvent.type(
        canvas.getByRole('textbox', { name: 'Message' }),
        'The export{Enter}drops the time zone.',
      )
      await userEvent.click(
        canvas.getByRole('button', { name: 'Send message' }),
      )
      await waitFor(() =>
        expect(args.onSend).toHaveBeenCalledWith(
          'The export\ndrops the time zone.',
        ),
      )
    },
  })

export const GrowsTallerWithEachSize = meta.story({
  render: (args) => <TextareaSizeColumn {...args} />,
  play: async ({ canvas }) => {
    const heights = textareaSizes.map((size) =>
      heightOf(canvas.getByRole('textbox', { name: size })),
    )
    await expect(heights).toEqual([...new Set(heights)].sort((a, b) => a - b))
  },
})

export const KeepsItsHeightWhateverTheRows = meta.story({
  args: { rows: 8 },
  render: (args) => <TextareaBesideDefault {...args} />,
  play: async ({ canvas }) => {
    await expect(
      heightOf(canvas.getByRole('textbox', { name: 'Message' })),
    ).toBe(heightOf(canvas.getByRole('textbox', { name: 'Reference' })))
  },
})

export const KeepsTheDefaultHeightForANumberSize = meta.story({
  args: { size: 4 },
  render: (args) => <TextareaBesideDefault {...args} />,
  play: async ({ canvas }) => {
    await expect(
      heightOf(canvas.getByRole('textbox', { name: 'Message' })),
    ).toBe(heightOf(canvas.getByRole('textbox', { name: 'Reference' })))
  },
})

export const NarrowsWithAWidthClass = meta.story({
  args: { className: 'max-w-48' },
  render: (args) => <TextareaBesideDefault {...args} />,
  play: async ({ canvas }) => {
    const widthOf = (name: string) =>
      canvas.getByRole('textbox', { name }).getBoundingClientRect().width
    await expect(widthOf('Message')).toBeLessThan(widthOf('Reference'))
  },
})

export const GrowsToTheMinimumHeightOfItsStyle = meta.story({
  args: { style: { minHeight: '160px' } },
  render: (args) => <TextareaBesideDefault {...args} />,
  play: async ({ canvas }) => {
    await expect(
      heightOf(canvas.getByRole('textbox', { name: 'Message' })),
    ).toBeGreaterThanOrEqual(160)
  },
})

export const MarksItselfFocusedWhileFocused = meta.story({
  args: { 'aria-label': undefined },
  render: (args) => <TextareaInBlurField {...args} />,
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.tab()
    await expect(textarea).toHaveFocus()
    await expect(textarea).toHaveAttribute('data-focused')
    await userEvent.tab()
    await expect(textarea).not.toHaveAttribute('data-focused')
  },
})

export const MarksItselfDirtyAndFilledAfterTyping = meta.story({
  args: { 'aria-label': undefined },
  render: (args) => <TextareaInBlurField {...args} />,
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.click(textarea)
    await expect(textarea).not.toHaveAttribute('data-dirty')
    await expect(textarea).not.toHaveAttribute('data-filled')
    await userEvent.type(textarea, 'Call before noon')
    await expect(textarea).not.toHaveAttribute('data-touched')
    await expect(textarea).not.toHaveAttribute('data-valid')
    await expect(textarea).toHaveAttribute('data-filled')
    await expect(textarea).toHaveAttribute('data-dirty')
  },
})

export const MarksItselfTouchedAndValidAfterLeaving = meta.story({
  args: { 'aria-label': undefined },
  render: (args) => <TextareaInBlurField {...args} />,
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(textarea, 'Call before noon')
    await userEvent.tab()
    await expect(textarea).toHaveAttribute('data-touched')
    await expect(textarea).toHaveAttribute('data-valid')
  },
})
