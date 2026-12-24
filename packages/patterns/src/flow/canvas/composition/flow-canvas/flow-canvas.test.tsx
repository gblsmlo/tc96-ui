import { expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import { renderToString } from 'react-dom/server'
import type { FlowCanvasProps } from '../../types'
import { FlowCanvas } from './flow-canvas'

const draw = (props?: Partial<FlowCanvasProps>) => {
  const canvas = new JSDOM(
    renderToString(<FlowCanvas connections={[]} steps={[]} {...props} />),
  ).window.document.querySelector('section')
  if (!canvas) throw new Error('The canvas was not drawn.')
  return canvas
}

const emptyIn = (canvas: Element) =>
  canvas.querySelector('[data-slot="flow-canvas-empty"]')

test('without steps it keeps the pane, to drop one, and shows the message', () => {
  const canvas = draw()

  expect(canvas.querySelector('.react-flow')).not.toBeNull()
  expect(emptyIn(canvas)).not.toBeNull()
})

test('while loading it is busy and does not say that it is empty', () => {
  const canvas = draw({ loading: true })

  expect(canvas.getAttribute('aria-busy')).toBe('true')
  expect(emptyIn(canvas)).toBeNull()
})
