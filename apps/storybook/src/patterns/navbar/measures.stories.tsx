import {
  Navbar,
  NavbarBreadcrumb,
  NavbarPeople,
  NavbarSearch,
} from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { people, searchGroups } from './navbar-fixtures'
import { ComposedNavbar, type ComposedNavbarProps } from './navbar-harness'

const meta = preview.type<{ args: ComposedNavbarProps }>().meta({
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedNavbar {...args} />,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Navbar/Measures',
})

export const CenterIsTheMiddleOfTheBar = meta.story({
  args: { center: <NavbarSearch groups={searchGroups} variant="field" /> },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('banner').getBoundingClientRect()
    const field = canvas
      .getByRole('button', { name: 'Buscar' })
      .getBoundingClientRect()
    await expect(
      Math.abs(field.left - bar.left - (bar.right - field.right)),
    ).toBeLessThanOrEqual(1)
  },
})

export const EndStaysInsideOnAPhone = meta.story({
  args: {
    center: <NavbarSearch groups={searchGroups} variant="field" />,
    end: <NavbarPeople people={people} />,
    start: <NavbarBreadcrumb items={[{ label: 'Um título '.repeat(20) }]} />,
  },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas }) => {
    const group = canvas.getByRole('group', { name: 'Pessoas nesta página' })
    await expect(group.getBoundingClientRect().right).toBeLessThanOrEqual(
      canvas.getByRole('banner').getBoundingClientRect().right,
    )
  },
})

export const LongPageNameStaysOnOneLine = meta.story({
  args: {
    end: <NavbarPeople people={people} />,
    start: <NavbarBreadcrumb items={[{ label: 'Um título '.repeat(20) }]} />,
  },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas }) => {
    const page = canvas.getByText(/^Um título/)
    const lineHeight = Number.parseFloat(getComputedStyle(page).lineHeight)
    await expect(page.getBoundingClientRect().height).toBeLessThanOrEqual(
      lineHeight + 1,
    )
    await expect(page.getBoundingClientRect().right).toBeLessThanOrEqual(
      canvas
        .getByRole('group', { name: 'Pessoas nesta página' })
        .getBoundingClientRect().left,
    )
  },
})
