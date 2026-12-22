import { CheckboxGroup } from '@tc96/primitives/checkbox-group'
import { expect, fireEvent, fn, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  checkboxGroupArgs,
  CheckboxGroupBeforeNeighbour,
  CheckboxGroupInForm,
  ComposedCheckboxGroup,
  FieldCheckboxGroup,
  NestedPermissions,
  type FormArgs,
} from './checkbox-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/CheckboxGroup/Behaviors',
  component: CheckboxGroup,
  tags: ['!autodocs'],
  args: { ...checkboxGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedCheckboxGroup {...args} />,
})

export const NamesTheGroupOfItsCheckboxes = meta.story({
  play: async ({ canvas }) => {
    const group = canvas.getByRole('group', { name: 'Frameworks' })
    await expect(within(group).getAllByRole('checkbox')).toHaveLength(3)
    await expect(
      canvas.getByRole('checkbox', { name: 'Next.js' }),
    ).toBeChecked()
  },
})

export const AddsAClickedItemToTheValue = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Vite' }))
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['next', 'vite'],
      expect.anything(),
    )
    await expect(canvas.getByRole('checkbox', { name: 'Vite' })).toBeChecked()
  },
})

export const RemovesAClickedItemFromTheValue = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Next.js' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      [],
      expect.anything(),
    )
    await expect(
      canvas.getByRole('checkbox', { name: 'Next.js' }),
    ).not.toBeChecked()
  },
})

export const TogglesAnItemWhenItsLabelIsClicked = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Astro'))
    await expect(canvas.getByRole('checkbox', { name: 'Astro' })).toBeChecked()
  },
})

export const TogglesTheFocusedItemWithSpace = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('checkbox', { name: 'Next.js' }),
    ).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(
      canvas.getByRole('checkbox', { name: 'Next.js' }),
    ).not.toBeChecked()
    await userEvent.keyboard(' ')
    await expect(
      canvas.getByRole('checkbox', { name: 'Next.js' }),
    ).toBeChecked()
  },
})

export const ReachesEachItemWithTab = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('checkbox', { name: 'Next.js' }),
    ).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('checkbox', { name: 'Vite' })).toHaveFocus()
  },
})

export const ChecksEveryItemFromTheParent = meta.story({
  render: (args) => <ComposedCheckboxGroup {...args} parent />,
  play: async ({ args, canvas, userEvent }) => {
    const parent = canvas.getByRole('checkbox', { name: 'Frameworks' })
    await expect(parent).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(parent)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['next', 'vite', 'astro'],
      expect.anything(),
    )
    await expect(parent).toHaveAttribute('aria-checked', 'true')
  },
})

export const ClearsEveryItemFromTheParent = meta.story({
  render: (args) => <ComposedCheckboxGroup {...args} parent />,
  play: async ({ canvas, userEvent }) => {
    const parent = canvas.getByRole('checkbox', { name: 'Frameworks' })
    await userEvent.click(parent)
    await expect(parent).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(parent)
    await expect(parent).toHaveAttribute('aria-checked', 'false')
    await expect(
      canvas.getByRole('checkbox', { name: 'Next.js' }),
    ).not.toBeChecked()
  },
})

export const RestoresThePartialSelectionFromTheParent = meta.story({
  render: (args) => <ComposedCheckboxGroup {...args} parent />,
  play: async ({ canvas, userEvent }) => {
    const parent = canvas.getByRole('checkbox', { name: 'Frameworks' })
    await userEvent.click(parent)
    await userEvent.click(parent)
    await expect(parent).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(parent)
    await expect(parent).toHaveAttribute('aria-checked', 'mixed')
    await expect(
      canvas.getByRole('checkbox', { name: 'Next.js' }),
    ).toBeChecked()
    await expect(
      canvas.getByRole('checkbox', { name: 'Vite' }),
    ).not.toBeChecked()
  },
})

export const ShowsOnTheParentHowManyItemsAreChecked = meta.story({
  args: { defaultValue: [] },
  render: (args) => <ComposedCheckboxGroup {...args} parent />,
  play: async ({ canvas, userEvent }) => {
    const parent = canvas.getByRole('checkbox', { name: 'Frameworks' })
    await expect(parent).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Next.js' }))
    await expect(parent).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Vite' }))
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Astro' }))
    await expect(parent).toHaveAttribute('aria-checked', 'true')
  },
})

export const LeavesADisabledItemOutWhenTheParentChecksAll = meta.story({
  args: { defaultValue: [] },
  render: (args) => <ComposedCheckboxGroup {...args} disabledItem parent />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Frameworks' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['next', 'vite'],
      expect.anything(),
    )
    await expect(
      canvas.getByRole('checkbox', { name: 'Astro' }),
    ).not.toBeChecked()
  },
})

export const DisabledItemIgnoresClicks = meta.story({
  render: (args) => <ComposedCheckboxGroup {...args} disabledItem />,
  play: async ({ args, canvas }) => {
    const astro = canvas.getByRole('checkbox', { name: 'Astro' })
    await expect(astro).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(astro)
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(
      canvas.getByRole('checkbox', { name: 'Astro' }),
    ).not.toBeChecked()
  },
})

export const DisabledItemIsSkippedByTab = meta.story({
  render: (args) => <CheckboxGroupBeforeNeighbour {...args} disabledItem />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByRole('checkbox', { name: 'Vite' })).toHaveFocus()
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Next step' }),
    ).toHaveFocus()
  },
})

export const DisabledIgnoresClicks = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const vite = canvas.getByRole('checkbox', { name: 'Vite' })
    await expect(vite).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(vite)
    await fireEvent.click(canvas.getByText('Vite'))
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(
      canvas.getByRole('checkbox', { name: 'Vite' }),
    ).not.toBeChecked()
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <CheckboxGroupBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Next step' }),
    ).toHaveFocus()
  },
})

export const TakesItsNameAndDescriptionFromTheField = meta.story({
  render: (args) => <FieldCheckboxGroup {...args} />,
  play: async ({ canvas }) => {
    const group = canvas.getByRole('group', { name: 'Frameworks' })
    await expect(group).toHaveAccessibleDescription(
      'Pick every framework your team ships with.',
    )
  },
})

export const MarksItselfAsDirtyAfterAChange = meta.story({
  render: (args) => <FieldCheckboxGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole('group', { name: 'Frameworks' })
    await expect(group).not.toHaveAttribute('data-dirty')
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Vite' }))
    await expect(group).toHaveAttribute('data-dirty')
  },
})

export const MarksItselfAsFilledOnlyWhileAnItemIsChecked = meta.story({
  render: (args) => <FieldCheckboxGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole('group', { name: 'Frameworks' })
    await expect(group).toHaveAttribute('data-filled')
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Next.js' }))
    await expect(group).not.toHaveAttribute('data-filled')
  },
})

export const ShowsNestedSelectionOnEachParent = meta.story({
  render: () => <NestedPermissions />,
  play: async ({ canvas, userEvent }) => {
    const editor = canvas.getByRole('checkbox', { name: 'Editor permissions' })
    const users = canvas.getByRole('checkbox', { name: 'Manage users' })
    await expect(editor).toHaveAttribute('aria-checked', 'mixed')
    await expect(users).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Create users' }),
    )
    await expect(users).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Edit users' }))
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Delete users' }),
    )
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Assign roles' }),
    )
    await expect(users).toHaveAttribute('aria-checked', 'true')
    await expect(editor).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Access reports' }),
    )
    await expect(editor).toHaveAttribute('aria-checked', 'true')
  },
})

export const SubmitsTheCheckedValuesWithItsForm = meta
  .type<{ args: FormArgs }>()
  .story({
    args: { onSubmit: fn() },
    render: (args) => <CheckboxGroupInForm {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      await userEvent.click(canvas.getByRole('checkbox', { name: 'Vite' }))
      await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
      await expect(args.onSubmit).toHaveBeenCalledOnce()
      await expect(args.onSubmit).toHaveBeenCalledWith(['next', 'vite'])
    },
  })
