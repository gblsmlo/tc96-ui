import { Spinner } from '@tc96/primitives/spinner'
import { expect, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  LoadingButtonBesideIconButton,
  SpinnerSizeRow,
  spinnerSizeRows,
} from './spinner-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Spinner/Behaviors',
  component: Spinner,
  tags: ['!autodocs'],
})

// A turning box reports a larger bounding box, so it is measured at rest.
const boxAtRest = (element: Element) => {
  for (const motion of element.getAnimations()) {
    motion.pause()
    motion.currentTime = 0
  }
  return element.getBoundingClientRect()
}

const turns = (element: Element) =>
  element.getAnimations().map((motion) => motion.effect?.getTiming().iterations)

export const IsAnnouncedAsAStatusNamedLoading = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveAccessibleName('Loading')
  },
})

export const TakesTheNameOfItsWork = meta.story({
  args: { 'aria-label': 'Loading invoices' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveAccessibleName(
      'Loading invoices',
    )
  },
})

export const KeepsSpinning = meta.story({
  play: async ({ canvas }) => {
    await expect(turns(canvas.getByRole('status'))).toEqual([Infinity])
  },
})

export const IsTwentyFourPixelsByDefault = meta.story({
  play: async ({ canvas }) => {
    const { height, width } = boxAtRest(canvas.getByRole('status'))
    await expect(width).toBe(24)
    await expect(height).toBe(24)
  },
})

export const KeepsSpinningAtEachSize = meta.story({
  render: () => <SpinnerSizeRow />,
  play: async ({ canvas }) => {
    const spinners = spinnerSizeRows.map(({ size }) =>
      canvas.getByRole('status', { name: size }),
    )
    await expect(spinners.map(turns)).toEqual(
      spinnerSizeRows.map(() => [Infinity]),
    )
    await expect(spinners.map((spinner) => boxAtRest(spinner).width)).toEqual(
      spinnerSizeRows.map(({ pixels }) => pixels),
    )
  },
})

export const TakesTheSizeItsButtonGivesIcons = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  render: () => <LoadingButtonBesideIconButton />,
  play: async ({ canvas }) => {
    await expect(window.innerWidth).toBeLessThan(640)
    const spinner = boxAtRest(
      within(canvas.getByRole('button', { name: /Save invoice/ })).getByRole(
        'status',
        { name: 'Loading' },
      ),
    )
    const icon = canvas
      .getByRole('button', { name: 'Saved' })
      .querySelector('svg')
      ?.getBoundingClientRect()
    await expect(spinner.width).toBeLessThan(24)
    await expect(spinner.width).toBe(icon?.width)
    await expect(spinner.height).toBe(icon?.height)
  },
})
