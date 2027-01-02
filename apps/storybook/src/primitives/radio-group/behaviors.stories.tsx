import { RadioGroup } from '@tc96/primitives/radio-group'
import { expect, fireEvent, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { hasForcedColorsOutline } from '../../test-utils/forced-colors.ts'
import {
  ComposedRadioGroup,
  FieldRadioGroup,
  radioGroupArgs,
  RadioGroupBeforeNeighbour,
  RadioGroupInForm,
  RequiredRadioGroupForm,
  type FormArgs,
} from './radio-group-fixtures.tsx'

const dotOf = (radio: HTMLElement) =>
  radio.querySelector('[data-slot="radio-indicator"]')

const meta = preview.meta({
  title: 'Primitives/RadioGroup/Behaviors',
  component: RadioGroup,
  tags: ['!autodocs'],
  args: { ...radioGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedRadioGroup {...args} />,
})

export const SelectsTheClickedRadio = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const next = canvas.getByRole('radio', { name: 'Next.js' })
    const vite = canvas.getByRole('radio', { name: 'Vite' })
    await userEvent.click(vite)
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'vite',
      expect.anything(),
    )
    await expect(next).not.toBeChecked()
    await expect(vite).toBeChecked()
  },
})

export const KeepsItsValueWhenTheSelectedRadioIsClicked = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const next = canvas.getByRole('radio', { name: 'Next.js' })
    await userEvent.click(next)
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(next).toBeChecked()
  },
})

export const SelectsARadioWhenItsLabelIsClicked = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Vite'))
    await expect(canvas.getByRole('radio', { name: 'Vite' })).toBeChecked()
  },
})

export const ShowsTheDotOnTheSelectedRadio = meta.story({
  play: async ({ canvas, userEvent }) => {
    const astro = canvas.getByRole('radio', { name: 'Astro' })
    await expect(dotOf(astro)).toBeNull()
    await userEvent.click(astro)
    await expect(dotOf(astro)).toBeVisible()
  },
})

export const NamesAndDescribesEachRadio = meta.story({
  render: (args) => <ComposedRadioGroup {...args} description />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('radio', { name: 'Vite' }),
    ).toHaveAccessibleDescription(
      'A dev server and bundler for single-page apps.',
    )
  },
})

export const PutsTheTabStopOnTheFirstRadioWithNothingSelected = meta.story({
  args: { defaultValue: undefined },
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole('radio', { name: 'Next.js' })
    await userEvent.tab()
    await expect(next).not.toBeChecked()
    await expect(next).toHaveFocus()
  },
})

export const SelectsTheFocusedRadioWithSpace = meta.story({
  args: { defaultValue: undefined },
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole('radio', { name: 'Next.js' })
    await userEvent.tab()
    await expect(next).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(next).toBeChecked()
  },
})

export const DoesNotSelectOnEnter = meta.story({
  args: { defaultValue: undefined },
  play: async ({ args, canvas, userEvent }) => {
    const next = canvas.getByRole('radio', { name: 'Next.js' })
    await userEvent.tab()
    await expect(next).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(next).not.toBeChecked()
  },
})

export const MovesTheSelectionWithArrowKeys = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const next = canvas.getByRole('radio', { name: 'Next.js' })
    const vite = canvas.getByRole('radio', { name: 'Vite' })
    await userEvent.tab()
    await expect(next).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(vite).toHaveFocus()
    await expect(vite).toBeChecked()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'vite',
      expect.anything(),
    )
    await userEvent.keyboard('{ArrowUp}')
    await expect(next).toHaveFocus()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'next',
      expect.anything(),
    )
    await expect(next).toBeChecked()
  },
})

export const WrapsTheSelectionAtTheEnds = meta.story({
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole('radio', { name: 'Next.js' })
    const astro = canvas.getByRole('radio', { name: 'Astro' })
    await userEvent.tab()
    await expect(next).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(astro).toHaveFocus()
    await expect(astro).toBeChecked()
    await userEvent.keyboard('{ArrowDown}')
    await expect(next).toHaveFocus()
    await expect(next).toBeChecked()
  },
})

export const IsASingleTabStopOnTheSelectedRadio = meta.story({
  args: { defaultValue: 'vite' },
  render: (args) => <RadioGroupBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('radio', { name: 'Vite' })).toHaveFocus()
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Next step' }),
    ).toHaveFocus()
  },
})

export const OnlyTheFocusedHasAnOutlineInForcedColors = meta.story({
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole('radio', { name: 'Next.js' })
    const vite = canvas.getByRole('radio', { name: 'Vite' })
    await expect(hasForcedColorsOutline(next)).toBe(false)
    await userEvent.tab()
    await expect(next).toHaveFocus()
    await expect(hasForcedColorsOutline(next)).toBe(true)
    await expect(hasForcedColorsOutline(vite)).toBe(false)
  },
})

export const DisabledItemIgnoresClicks = meta.story({
  render: (args) => <ComposedRadioGroup {...args} disabledItem />,
  play: async ({ args, canvas }) => {
    const vite = canvas.getByRole('radio', { name: 'Vite' })
    await expect(vite).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(vite)
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(vite).not.toBeChecked()
  },
})

export const DisabledItemIsSkippedByArrowKeys = meta.story({
  render: (args) => <ComposedRadioGroup {...args} disabledItem />,
  play: async ({ canvas, userEvent }) => {
    const astro = canvas.getByRole('radio', { name: 'Astro' })
    await userEvent.tab()
    await expect(canvas.getByRole('radio', { name: 'Next.js' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(astro).toBeChecked()
    await expect(astro).toHaveFocus()
  },
})

export const DisabledIgnoresClicks = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const vite = canvas.getByRole('radio', { name: 'Vite' })
    const group = canvas.getByRole('radiogroup')
    await expect(group).toHaveAttribute('aria-disabled', 'true')
    for (const radio of canvas.getAllByRole('radio')) {
      await expect(radio).toHaveAttribute('aria-disabled', 'true')
    }
    await fireEvent.click(vite)
    await fireEvent.click(canvas.getByText('Vite'))
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(vite).not.toBeChecked()
  },
})

export const DisabledIgnoresArrowKeys = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const next = canvas.getByRole('radio', { name: 'Next.js' })
    await userEvent.tab()
    await expect(next).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(canvas.getByRole('radio', { name: 'Vite' })).not.toBeChecked()
    await expect(next).toBeChecked()
  },
})

export const ReadOnlyIgnoresClicks = meta.story({
  args: { readOnly: true },
  play: async ({ args, canvas, userEvent }) => {
    const astro = canvas.getByRole('radio', { name: 'Astro' })
    await expect(canvas.getByRole('radiogroup')).toHaveAttribute(
      'aria-readonly',
      'true',
    )
    await userEvent.click(astro)
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(canvas.getByRole('radio', { name: 'Next.js' })).toBeChecked()
    await expect(astro).not.toBeChecked()
  },
})

export const ReadOnlyMovesFocusWithoutSelecting = meta.story({
  args: { readOnly: true },
  play: async ({ args, canvas, userEvent }) => {
    const vite = canvas.getByRole('radio', { name: 'Vite' })
    await userEvent.tab()
    await expect(canvas.getByRole('radio', { name: 'Next.js' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(vite).toHaveFocus()
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(canvas.getByRole('radio', { name: 'Next.js' })).toBeChecked()
    await expect(vite).not.toBeChecked()
  },
})

export const TakesItsNameFromTheLegend = meta.story({
  render: (args) => <FieldRadioGroup {...args} />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('radiogroup', { name: 'Framework' }),
    ).toBeVisible()
  },
})

export const IsDescribedByTheFieldDescription = meta.story({
  render: (args) => <FieldRadioGroup {...args} />,
  play: async ({ canvas }) => {
    const description = 'Pick the framework the project starts on.'
    await expect(canvas.getByRole('radiogroup')).toHaveAccessibleDescription(
      description,
    )
    await expect(
      canvas.getByRole('radio', { name: 'Vite' }),
    ).toHaveAccessibleDescription(description)
  },
})

export const DoesNotSubmitAFormWhileRequiredAndEmpty = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { defaultValue: undefined, onSubmit: fn() },
    render: (args) => <RequiredRadioGroupForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const error = 'Choose a framework to continue.'
      await expect(canvas.getByRole('radiogroup')).toHaveAttribute(
        'aria-required',
        'true',
      )
      await expect(canvas.queryByText(error)).toBeNull()
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(args.onSubmit).not.toHaveBeenCalled()
      for (const radio of canvas.getAllByRole('radio')) {
        await expect(radio).toHaveAttribute('aria-invalid', 'true')
      }
      await expect(canvas.getByText(error)).toBeVisible()
    },
  })

export const SubmitsAFormOnceARequiredRadioIsPicked = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { defaultValue: undefined, onSubmit: fn() },
    render: (args) => <RequiredRadioGroupForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(
        canvas.getByRole('radio', { name: 'Next.js' }),
      ).toHaveAttribute('aria-invalid', 'true')
      await userEvent.click(canvas.getByRole('radio', { name: 'Vite' }))
      await expect(
        canvas.getByRole('radio', { name: 'Next.js' }),
      ).not.toHaveAttribute('aria-invalid')
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(args.onSubmit).toHaveBeenCalledOnce()
      await expect(args.onSubmit).toHaveBeenCalledWith('vite')
    },
  })

export const SubmitsItsDefaultValueWithItsForm = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { onSubmit: fn() },
    render: (args) => <RadioGroupInForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(args.onSubmit).toHaveBeenCalledWith('next')
    },
  })

export const SubmitsTheClickedValueWithItsForm = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { onSubmit: fn() },
    render: (args) => <RadioGroupInForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      await userEvent.click(canvas.getByRole('radio', { name: 'Astro' }))
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(args.onSubmit).toHaveBeenCalledWith('astro')
    },
  })
