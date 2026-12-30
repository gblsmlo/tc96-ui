import { Wizard } from '@tc96/patterns'
import { expect, fn, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import { WizardCanvas, wizardParameters } from './wizard-fixtures'
import {
  ComposedWizard,
  ReviewWithEditButton,
  wizardArgs,
  type WizardStoryArgs,
} from './wizard-harness'

const meta = preview.type<{ args: WizardStoryArgs }>().meta({
  args: { ...wizardArgs, onValueChange: fn() },
  component: metaComponent<WizardStoryArgs>(Wizard),
  decorators: [WizardCanvas],
  parameters: wizardParameters,
  render: (args) => <ComposedWizard {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Wizard/Behaviors',
})

const stepIn = (canvasElement: HTMLElement, name: RegExp) =>
  within(
    within(canvasElement).getByRole('navigation', { name: wizardArgs.label }),
  ).getByRole('button', { name })

export const ClickingAStepReportsItUnlessItIsTheCurrentOne = meta.story({
  play: async ({ args, canvasElement, userEvent }) => {
    await userEvent.click(stepIn(canvasElement, /^Detalhes/))
    await expect(args.onValueChange).not.toHaveBeenCalled()

    await userEvent.click(stepIn(canvasElement, /^Tipo/))
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith('type')
  },
})

export const DisabledStepIgnoresClicks = meta.story({
  args: { lockedSteps: true },
  play: async ({ args, canvasElement, userEvent }) => {
    const review = stepIn(canvasElement, /^Revisão/)
    await userEvent.click(review)
    await expect(review).toBeDisabled()
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const ButtonsReachTheStepsTheNavigationLocks = meta.story({
  args: { lockedSteps: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Próximo' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Anterior' }))
    await expect(args.onValueChange).toHaveBeenNthCalledWith(1, 'usage')
    await expect(args.onValueChange).toHaveBeenNthCalledWith(2, 'details')
  },
})

export const PreventedClickKeepsTheStep = meta.story({
  args: { onNext: (event) => event.preventDefault() },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Próximo' }))
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(stepIn(canvasElement, /^Detalhes/)).toHaveAttribute(
      'aria-current',
      'step',
    )
  },
})

export const MovingFocusesThePanelOfTheNewStep = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Próximo' }))
    const panel = await canvas.findByRole('region', { name: 'Uso' })
    await waitFor(() => expect(panel).toHaveFocus())
    await expect(panel).toHaveFocus()
  },
})

export const ClickingAStepKeepsTheFocusOnIt = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const type = stepIn(canvasElement, /^Tipo/)
    await userEvent.click(type)
    await expect(
      await canvas.findByRole('region', { name: 'Tipo do cupom' }),
    ).toBeVisible()
    await expect(type).toHaveFocus()
  },
})

export const PanelTakesTheFocusOfAButtonThatLeft = meta.story({
  render: () => <ReviewWithEditButton />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Editar tipo' }))
    const panel = await canvas.findByRole('region', { name: 'Tipo do cupom' })
    await waitFor(() => expect(panel).toHaveFocus())
    await expect(panel).toHaveFocus()
  },
})
