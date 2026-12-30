import { AppShell } from '@tc96/patterns'
import { expect, waitFor } from 'storybook/test'
import { helpNavigation, longNavigation } from './app-shell-fixtures'
import {
  ComposedShell,
  type ComposedShellProps,
  LongPage,
} from './app-shell-harness'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ComposedShellProps }>().meta({
  component: AppShell,
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedShell {...args} />,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/AppShell/Measures',
})

const freeSpaceAround = (first: Element, last: Element = first) => {
  const viewport = first.closest('[data-slot="scroll-area-viewport"]')
  if (!viewport) throw new Error('The navigation is outside the sidebar')
  const area = viewport.getBoundingClientRect()
  return {
    above: first.getBoundingClientRect().top - area.top,
    below: area.bottom - last.getBoundingClientRect().bottom,
    viewport,
  }
}

export const CenterLeavesTheSameSpaceOnBothSides = meta.story({
  args: { align: 'center' },
  play: async ({ canvas }) => {
    const { above, below } = freeSpaceAround(
      canvas.getByRole('navigation', { name: 'Navegação principal' }),
    )
    await expect(above).toBeGreaterThan(10)
    await expect(Math.abs(above - below)).toBeLessThanOrEqual(1)
  },
})

export const BottomLeavesTheSpaceAbove = meta.story({
  args: { align: 'bottom' },
  play: async ({ canvas }) => {
    const { above, below } = freeSpaceAround(
      canvas.getByRole('navigation', { name: 'Navegação principal' }),
    )
    await expect(Math.abs(below)).toBeLessThanOrEqual(1)
    await expect(above).toBeGreaterThan(10)
  },
})

export const BetweenSendsTheLastMenuToTheBottom = meta.story({
  args: { align: 'between', secondaryNavigation: helpNavigation },
  play: async ({ canvas }) => {
    const { above, below } = freeSpaceAround(
      canvas.getByRole('navigation', { name: 'Navegação principal' }),
      canvas.getByRole('navigation', { name: 'Ajuda' }),
    )
    await expect(Math.abs(above)).toBeLessThanOrEqual(1)
    await expect(Math.abs(below)).toBeLessThanOrEqual(1)
  },
})

export const LongCenteredMenuReachesBothEnds = meta.story({
  args: { align: 'center', navigation: longNavigation },
  play: async ({ canvas }) => {
    const nav = canvas.getByRole('navigation', { name: 'Navegação principal' })
    const { above, viewport } = freeSpaceAround(nav)
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
    await expect(Math.abs(above)).toBeLessThanOrEqual(1)
    viewport.scrollTop = viewport.scrollHeight
    await expect(Math.abs(freeSpaceAround(nav).below)).toBeLessThanOrEqual(1)
  },
})

export const LongBottomMenuReachesBothEnds = meta.story({
  args: { align: 'bottom', navigation: longNavigation },
  play: async ({ canvas }) => {
    const nav = canvas.getByRole('navigation', { name: 'Navegação principal' })
    const { above, viewport } = freeSpaceAround(nav)
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
    await expect(Math.abs(above)).toBeLessThanOrEqual(1)
    viewport.scrollTop = viewport.scrollHeight
    await expect(Math.abs(freeSpaceAround(nav).below)).toBeLessThanOrEqual(1)
  },
})

export const HeaderStaysWhileTheBodyScrolls = meta.story({
  args: { body: <LongPage /> },
  play: async ({ canvas }) => {
    const trail = canvas.getByRole('navigation', {
      name: 'Trilha de navegação',
    })
    const before = trail.getBoundingClientRect().top
    canvas.getByText('Parágrafo 60').scrollIntoView()
    await waitFor(() =>
      expect(
        canvas.getByText('Parágrafo 1').getBoundingClientRect().bottom,
      ).toBeLessThan(0),
    )
    await expect(trail.getBoundingClientRect().top).toBe(before)
  },
})
