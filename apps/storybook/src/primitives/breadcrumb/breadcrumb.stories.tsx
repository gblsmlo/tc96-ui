import { CaretRightIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@tc96/primitives/breadcrumb'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuItem,
  MenuLinkItem,
  MenuPopup,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { Fragment } from 'react'
import { expect, fn, isInaccessible, userEvent, within } from 'storybook/test'
import { isIcon } from '../../test-utils/is-icon'

interface Level {
  href: string
  label: string
}

const rootLevel: Level = { href: '#/', label: 'Home' }

const hiddenLevels: readonly Level[] = [
  { href: '#/documents', label: 'Documents' },
  { href: '#/documents/finance', label: 'Finance' },
]

const parentLevel: Level = {
  href: '#/documents/finance/reports',
  label: 'Reports',
}

const onNavigate = fn()

interface TrailOptions {
  asButtons?: boolean
  bareEllipsis?: boolean
  collapsedMenu?: boolean
  page?: string
  separator?: string
}

const LevelLink = ({
  asButtons,
  level,
}: Readonly<{ asButtons?: boolean; level: Level }>) =>
  asButtons ? (
    <BreadcrumbLink
      onClick={() => onNavigate(level.href)}
      render={(props) => <button {...props} type="button" />}
    >
      {level.label}
    </BreadcrumbLink>
  ) : (
    <BreadcrumbLink href={level.href}>{level.label}</BreadcrumbLink>
  )

const CollapsedMenu = ({ asButtons }: Readonly<{ asButtons?: boolean }>) => (
  <Menu>
    <MenuTrigger
      aria-label={`Show ${hiddenLevels.length} more levels`}
      render={<Button size="icon-xs" variant="ghost" />}
    >
      <BreadcrumbEllipsis />
    </MenuTrigger>
    <MenuPopup align="start">
      {hiddenLevels.map((level) =>
        asButtons ? (
          <MenuItem key={level.href} onClick={() => onNavigate(level.href)}>
            {level.label}
          </MenuItem>
        ) : (
          <MenuLinkItem href={level.href} key={level.href}>
            {level.label}
          </MenuLinkItem>
        ),
      )}
    </MenuPopup>
  </Menu>
)

const Trail = ({
  asButtons,
  bareEllipsis,
  collapsedMenu,
  page = 'Annual report',
  separator,
}: Readonly<TrailOptions>) => {
  const divider = (key?: string) => (
    <BreadcrumbSeparator key={key}>{separator}</BreadcrumbSeparator>
  )
  const collapsed = bareEllipsis || collapsedMenu

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <LevelLink asButtons={asButtons} level={rootLevel} />
        </BreadcrumbItem>
        {divider()}
        {collapsed ? (
          <>
            <BreadcrumbItem>
              {bareEllipsis ? (
                <BreadcrumbEllipsis />
              ) : (
                <CollapsedMenu asButtons={asButtons} />
              )}
            </BreadcrumbItem>
            {divider()}
          </>
        ) : (
          hiddenLevels.map((level) => (
            <Fragment key={level.href}>
              <BreadcrumbItem>
                <LevelLink asButtons={asButtons} level={level} />
              </BreadcrumbItem>
              {divider()}
            </Fragment>
          ))
        )}
        <BreadcrumbItem>
          <LevelLink asButtons={asButtons} level={parentLevel} />
        </BreadcrumbItem>
        {page ? (
          <>
            {divider()}
            <BreadcrumbItem>
              <BreadcrumbPage>{page}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        ) : null}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

const meta = {
  beforeEach: () => {
    onNavigate.mockClear()
  },
  component: Breadcrumb,
  parameters: { layout: 'centered' },
  render: () => <Trail />,
  subcomponents: {
    BreadcrumbEllipsis,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
  },
  title: 'Primitives/Breadcrumb',
} satisfies Meta<typeof Breadcrumb>

export default meta

type Story = StoryObj<typeof meta>

const getSlots = (root: HTMLElement, slot: string) =>
  Array.from(root.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`))

const colorOf = (root: HTMLElement, className: string) => {
  const probe = document.createElement('span')
  probe.className = className
  root.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color
}

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', {
      name: 'breadcrumb',
    })
    await expect(nav).toHaveAttribute('data-slot', 'breadcrumb')
    const list = within(nav).getByRole('list')
    await expect(list.tagName).toBe('OL')
    await expect(list).toHaveAttribute('data-slot', 'breadcrumb-list')
    const items = within(list).getAllByRole('listitem')
    await expect(items).toHaveLength(5)
    for (const item of items) {
      await expect(item).toHaveAttribute('data-slot', 'breadcrumb-item')
    }
  },
}

export const NamedLandmark: Story = {
  render: () => (
    <Breadcrumb aria-label="Folder path">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Reports</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('navigation', { name: 'Folder path' }),
    ).toHaveAttribute('data-slot', 'breadcrumb')
    await expect(
      canvas.queryByRole('navigation', { name: 'breadcrumb' }),
    ).toBeNull()
  },
}

export const CurrentPage: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const page = canvas.getByText('Annual report')
    await expect(page).toHaveAttribute('data-slot', 'breadcrumb-page')
    await expect(page).toHaveAttribute('aria-current', 'page')
    await expect(page.tagName).toBe('SPAN')
    await expect(
      canvas.queryByRole('link', { name: 'Annual report' }),
    ).toBeNull()
    const links = canvas.getAllByRole('link')
    await expect(links).toHaveLength(4)
    for (const link of links) {
      await expect(link).toHaveAttribute('data-slot', 'breadcrumb-link')
      await expect(link).not.toHaveAttribute('aria-current')
    }
    const muted = colorOf(canvasElement, 'text-muted-foreground')
    const foreground = colorOf(canvasElement, 'text-foreground')
    await expect(muted).not.toBe(foreground)
    await expect(getComputedStyle(canvas.getByRole('list')).color).toBe(muted)
    await expect(
      getComputedStyle(canvas.getByRole('link', { name: 'Reports' })).color,
    ).toBe(muted)
    await expect(getComputedStyle(page).color).toBe(foreground)
  },
}

export const WithoutCurrentPage: Story = {
  render: () => <Trail page="" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getAllByRole('link')).toHaveLength(4)
    await expect(getSlots(canvasElement, 'breadcrumb-page')).toHaveLength(0)
    await expect(getSlots(canvasElement, 'breadcrumb-separator')).toHaveLength(
      3,
    )
  },
}

export const ChevronSeparator: Story = {
  play: async ({ canvasElement }) => {
    const separators = getSlots(canvasElement, 'breadcrumb-separator')
    await expect(separators).toHaveLength(4)
    for (const separator of separators) {
      await expect(separator.tagName).toBe('LI')
      await expect(separator.parentElement).toHaveAttribute(
        'data-slot',
        'breadcrumb-list',
      )
      await expect(isInaccessible(separator)).toBe(true)
      const icon = separator.querySelector(':scope > svg')
      if (!(icon instanceof SVGElement)) throw new Error('No chevron.')
      await expect(isIcon(icon, CaretRightIcon)).toBe(true)
      const box = icon.getBoundingClientRect()
      await expect([box.width, box.height]).toEqual([16, 16])
    }
  },
}

export const SlashSeparator: Story = {
  render: () => <Trail separator="/" />,
  play: async ({ canvasElement }) => {
    const separators = getSlots(canvasElement, 'breadcrumb-separator')
    await expect(separators).toHaveLength(4)
    for (const separator of separators) {
      await expect(separator).toHaveTextContent('/')
      await expect(separator.querySelector('svg')).toBeNull()
    }
  },
}

export const BareEllipsis: Story = {
  render: () => <Trail bareEllipsis />,
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', {
      name: 'breadcrumb',
    })
    const [ellipsis] = getSlots(nav, 'breadcrumb-ellipsis')
    if (!ellipsis) throw new Error('No ellipsis.')
    await expect(isInaccessible(ellipsis)).toBe(true)
    await expect(within(nav).getAllByRole('link')).toHaveLength(2)
  },
}

export const EllipsisMenu: Story = {
  render: () => <Trail collapsedMenu />,
}

export const AsButtons: Story = {
  render: () => <Trail asButtons />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('link')).toBeNull()
    const reports = canvas.getByRole('button', { name: 'Reports' })
    await expect(reports).toHaveAttribute('data-slot', 'breadcrumb-link')
    await expect(reports).toHaveClass('hover:text-foreground')
    await userEvent.click(reports)
    await expect(onNavigate).toHaveBeenLastCalledWith(
      '#/documents/finance/reports',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Home' }))
    await expect(onNavigate).toHaveBeenLastCalledWith('#/')
    await expect(onNavigate).toHaveBeenCalledTimes(2)
  },
}

export const KeyboardOrder: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const nav = canvas.getByRole('navigation', { name: 'breadcrumb' })
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
    for (const name of ['Home', 'Documents', 'Finance', 'Reports']) {
      await userEvent.tab()
      await expect(canvas.getByRole('link', { name })).toHaveFocus()
    }
    await userEvent.tab()
    await expect(nav.contains(document.activeElement)).toBe(false)
  },
}

export const NarrowWrap: Story = {
  render: () => (
    <div className="w-48">
      <Trail />
    </div>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list')
    await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth)
    const [first] = within(list).getAllByRole('listitem')
    if (!first) throw new Error('No item.')
    await expect(list.getBoundingClientRect().height).toBeGreaterThan(
      first.getBoundingClientRect().height * 2,
    )
  },
}
