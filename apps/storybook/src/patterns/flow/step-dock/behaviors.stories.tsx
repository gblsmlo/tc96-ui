import {
  FLOW_STEP_TRANSFER_TYPE,
  FlowStepDock,
  serializeStepTransfer,
} from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import { fullScreen } from '../canvas/canvas-fixtures'
import {
  ComposedStepDock,
  stepDockArgs,
  type StepDockStoryArgs,
} from './step-dock-fixtures'

const meta = preview.type<{ args: StepDockStoryArgs }>().meta({
  args: { ...stepDockArgs, onPick: fn(), onStepDrop: fn() },
  component: metaComponent<StepDockStoryArgs>(FlowStepDock),
  parameters: fullScreen,
  render: (args) => <ComposedStepDock {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Step Dock/Behaviors',
})

const slack = expect.objectContaining({ id: 'slack' })
const somewhere = { x: expect.any(Number), y: expect.any(Number) }

const groupIn = (canvasElement: HTMLElement, name: string) =>
  within(
    within(canvasElement).getByRole('toolbar', { name: 'Passos' }),
  ).getByRole('button', { name })

const pickSlack = async (canvasElement: HTMLElement) => {
  await within(canvasElement).findByRole('group', { name: /^Novo lead/ })
  await userEvent.click(groupIn(canvasElement, 'Comunicação'))
  const pieces = await screen.findByRole('dialog', { name: 'Comunicação' })
  await userEvent.click(
    within(pieces).getByRole('button', { name: 'Mensagem no Slack' }),
  )
  await expect(
    await within(canvasElement).findByText(
      'Clique onde Mensagem no Slack deve ficar',
    ),
  ).toBeVisible()
}

const clickPane = (
  canvasElement: HTMLElement,
  at: { x: number; y: number },
  init?: MouseEventInit,
) => {
  const pane = canvasElement.querySelector('.react-flow__pane')
  if (!pane) throw new Error('The canvas was not drawn.')
  pane.dispatchEvent(
    new MouseEvent('click', {
      bubbles: true,
      clientX: at.x,
      clientY: at.y,
      ...init,
    }),
  )
}

const barIsGone = (canvasElement: HTMLElement) =>
  waitFor(() =>
    expect(
      canvasElement.querySelector('[data-slot="flow-placing-bar"]'),
    ).toBeNull(),
  )

export const PickedStepLandsWhereTheUserClicks = meta.story({
  play: async ({ args, canvasElement }) => {
    await pickSlack(canvasElement)
    await expect(args.onPick).toHaveBeenCalledOnce()
    await expect(args.onStepDrop).not.toHaveBeenCalled()

    clickPane(canvasElement, { x: 300, y: 40 })
    await expect(args.onStepDrop).toHaveBeenCalledOnce()
    await expect(args.onStepDrop).toHaveBeenLastCalledWith(slack, somewhere)
    await barIsGone(canvasElement)
  },
})

export const PickedStepLandsOnAConnection = meta.story({
  play: async ({ args, canvasElement }) => {
    await pickSlack(canvasElement)
    const boxOf = (id: string) => {
      const step = canvasElement.querySelector(
        `.react-flow__node[data-id="${id}"]`,
      )
      if (!step) throw new Error(`The step ${id} was not drawn.`)
      return step.getBoundingClientRect()
    }
    const source = boxOf('form')
    const target = boxOf('qualified')

    clickPane(canvasElement, {
      x: (source.right + target.left) / 2,
      y: source.top + source.height / 2,
    })
    await expect(args.onStepDrop).toHaveBeenLastCalledWith(
      slack,
      somewhere,
      expect.objectContaining({ id: 'form-qualified' }),
    )
  },
})

export const ShiftKeepsTheStepForAnotherPlace = meta.story({
  play: async ({ args, canvasElement }) => {
    await pickSlack(canvasElement)
    clickPane(canvasElement, { x: 300, y: 40 }, { shiftKey: true })
    clickPane(canvasElement, { x: 600, y: 40 })
    await expect(args.onStepDrop).toHaveBeenCalledTimes(2)
    await barIsGone(canvasElement)
  },
})

export const EscapeGivesTheStepUp = meta.story({
  play: async ({ args, canvasElement }) => {
    await pickSlack(canvasElement)
    await userEvent.keyboard('{Escape}')
    await barIsGone(canvasElement)
    clickPane(canvasElement, { x: 300, y: 40 })
    await expect(args.onStepDrop).not.toHaveBeenCalled()
  },
})

export const DropOnTheOpenGroupAddsNothing = meta.story({
  play: async ({ args, canvasElement }) => {
    await userEvent.click(groupIn(canvasElement, 'Fluxo'))
    const pieces = await screen.findByRole('dialog', { name: 'Fluxo' })
    const dataTransfer = new DataTransfer()
    dataTransfer.setData(
      FLOW_STEP_TRANSFER_TYPE,
      serializeStepTransfer({ group: 'Fluxo', id: 'wait', label: 'Esperar' }),
    )
    pieces.dispatchEvent(
      new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer }),
    )
    await expect(args.onStepDrop).not.toHaveBeenCalled()
  },
})

export const KeyboardPicksAndPlacesInTheCenter = meta.story({
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByRole('group', { name: /^Novo lead/ })
    groupIn(canvasElement, 'Gatilhos').focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(groupIn(canvasElement, 'Fluxo')).toHaveFocus()

    await userEvent.keyboard('{Enter}')
    const pieces = await screen.findByRole('dialog', { name: 'Fluxo' })
    const condition = within(pieces).getByRole('button', { name: 'Condição' })
    await waitFor(() => expect(condition).toHaveFocus())
    await userEvent.keyboard('{Enter}')

    const center = await canvas.findByRole('button', { name: 'Pôr no centro' })
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Fluxo' })).toBeNull(),
    )
    await expect(center).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onStepDrop).toHaveBeenCalledOnce()
    await barIsGone(canvasElement)
    await expect(
      canvas.getByRole('region', { name: 'Canvas do fluxo' }),
    ).toHaveFocus()
  },
})
