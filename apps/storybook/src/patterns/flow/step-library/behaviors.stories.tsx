import {
  FLOW_STEP_TRANSFER_TYPE,
  type FlowStepGroup,
  FlowStepLibrary,
  type FlowStepLibraryProps,
  type FlowStepType,
  parseStepTransfer,
} from '@tc96/patterns'
import { expect, fn, userEvent, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import { flowStepLibraryPtBr } from '../../../vocabulary/pt-br/patterns/flow.ts'
import { EditorFrame } from './step-library-fixtures'

const sendEmail: FlowStepType = {
  description: 'Envia uma mensagem por e-mail',
  group: 'Mensagens',
  id: 'send-email',
  kind: 'action',
  label: 'Enviar e-mail',
}

const readRecord: FlowStepType = {
  group: 'Dados',
  id: 'read-record',
  kind: 'trigger',
  label: 'Ler registro',
}

const groups: FlowStepGroup[] = [
  { label: 'Mensagens', types: [sendEmail] },
  { label: 'Dados', types: [readRecord] },
]

const meta = preview.type<{ args: FlowStepLibraryProps }>().meta({
  args: { ...flowStepLibraryPtBr, groups, onAdd: fn() },
  component: metaComponent<FlowStepLibraryProps>(FlowStepLibrary),
  decorators: [EditorFrame],
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Step Library/Behaviors',
})

const item = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: 'Enviar e-mail' })

export const ClickCallsOnAdd = meta.story({
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Ler registro' }),
    )
    await expect(args.onAdd).toHaveBeenCalledOnce()
    await expect(args.onAdd).toHaveBeenLastCalledWith(readRecord)
  },
})

export const KeyboardAddsStep = meta.story({
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const tabTo = async (target: Element) => {
      for (
        let step = 0;
        step < 10 && document.activeElement !== target;
        step += 1
      )
        await userEvent.tab()
      await expect(target).toHaveFocus()
    }

    await tabTo(canvas.getByRole('button', { name: 'Enviar e-mail' }))
    await userEvent.keyboard('{Enter}')
    await expect(args.onAdd).toHaveBeenCalledOnce()
    await expect(args.onAdd).toHaveBeenLastCalledWith(sendEmail)

    await tabTo(canvas.getByRole('button', { name: 'Ler registro' }))
    await userEvent.keyboard(' ')
    await expect(args.onAdd).toHaveBeenCalledTimes(2)
    await expect(args.onAdd).toHaveBeenLastCalledWith(readRecord)
  },
})

export const DragStartWritesStepType = meta.story({
  play: async ({ args, canvasElement }) => {
    const dataTransfer = new DataTransfer()
    let effectAllowed = 'all'
    Object.defineProperty(dataTransfer, 'effectAllowed', {
      get: () => effectAllowed,
      set: (value: string) => {
        effectAllowed = value
      },
    })
    item(canvasElement).dispatchEvent(
      new DragEvent('dragstart', {
        bubbles: true,
        cancelable: true,
        dataTransfer,
      }),
    )
    await expect(
      parseStepTransfer(dataTransfer.getData(FLOW_STEP_TRANSFER_TYPE)),
    ).toEqual(sendEmail)
    await expect(dataTransfer.getData('text/plain')).toBe('Enviar e-mail')
    await expect(effectAllowed).toBe('copy')
    await expect(args.onAdd).not.toHaveBeenCalled()
  },
})

export const DisabledBlocksClickAndDrag = meta.story({
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const button = item(canvasElement)
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute('draggable', 'false')
    button.click()
    await expect(args.onAdd).not.toHaveBeenCalled()
  },
})
