import { SidePanel, type SidePanelProps } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import { expect, fireEvent, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { BesideContent, sidePanelParameters } from './side-panel-fixtures.tsx'
import { sidePanelArgs } from './side-panel-harness.tsx'

const onSizeChange = fn()

const meta = preview.meta({
  args: {
    ...sidePanelArgs,
    resize: { ...sidePanelArgs.resize, onSizeChange },
  },
  beforeEach: () => {
    onSizeChange.mockClear()
  },
  component: SidePanel,
  decorators: [BesideContent],
  parameters: sidePanelParameters,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/SidePanel/Behaviors',
})

const widthOf = (canvasElement: HTMLElement) =>
  canvasElement
    .querySelector('[data-slot="side-panel"]')
    ?.getBoundingClientRect().width

export const KeysResizeUpToTheLimits = meta.story({
  args: { side: 'left' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const handle = canvas.getByRole('separator', { name: 'Largura do painel' })
    handle.focus()

    await userEvent.keyboard('{ArrowRight}')
    await expect(widthOf(canvasElement)).toBe(336)
    await expect(handle).toHaveAttribute('aria-valuenow', '336')
    await userEvent.keyboard('{End}')
    await expect(widthOf(canvasElement)).toBe(480)
    await userEvent.keyboard('{Home}')
    await expect(widthOf(canvasElement)).toBe(240)
    await expect(onSizeChange.mock.calls).toEqual([[336], [480], [240]])
  },
})

export const DragReportsTheWidthOnce = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const handle = canvas.getByRole('separator', { name: 'Largura do painel' })
    // The browser refuses to capture the pointer of an event made by a script.
    handle.setPointerCapture = () => undefined

    await fireEvent.pointerDown(handle, { button: 0, clientX: 600 })
    await fireEvent.pointerMove(handle, { clientX: 580 })
    await fireEvent.pointerMove(handle, { clientX: 540 })
    await expect(widthOf(canvasElement)).toBe(380)
    await expect(onSizeChange).not.toHaveBeenCalled()
    await fireEvent.lostPointerCapture(handle)
    await expect(onSizeChange.mock.calls).toEqual([[380]])
  },
})

export const CloseReturnsTheFocusToTheOpener = meta.story({
  play: async ({ canvas, userEvent }) => {
    const opener = canvas.getByRole('button', { name: 'Ver detalhes' })

    await userEvent.click(opener)
    await userEvent.click(canvas.getByRole('button', { name: 'Fechar' }))
    await expect(canvas.queryByRole('region')).not.toBeInTheDocument()
    await expect(opener).toHaveFocus()
  },
  render: (args) => <OpenedByAButton {...args} />,
})

function OpenedByAButton(props: SidePanelProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="secondary">
        Ver detalhes
      </Button>
      <SidePanel {...props} onOpenChange={setOpen} open={open} />
    </>
  )
}
