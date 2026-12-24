import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import type { ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import type { ShellNavGroup, ShellWorkspace } from '../../core'
import { AppShellMainHeader } from '../app-shell-main'
import { AppShellNav } from '../app-shell-nav'
import { AppShellProjects } from '../app-shell-projects'
import { AppShellSections } from '../app-shell-sections'
import { AppShellUsage } from '../app-shell-usage'
import { AppShellWorkspaceSwitcher } from '../app-shell-workspace-switcher'
import { AppShell, type AppShellProps } from './app-shell'

const draw = (children: ReactNode, props?: Partial<AppShellProps>) =>
  new JSDOM(renderToString(<AppShell {...props}>{children}</AppShell>)).window
    .document.body

const byText = (root: HTMLElement, selector: string, text: string) => {
  const found = [...root.querySelectorAll<HTMLElement>(selector)].find(
    (element) => element.textContent === text,
  )
  if (!found) throw new Error(`No ${selector} says ${text}.`)
  return found
}

const onPeople: ShellNavGroup[] = [
  {
    items: [
      {
        active: true,
        items: [{ active: true, href: '/people', title: 'People' }],
        title: 'Contacts',
      },
    ],
  },
]

const workspaces: ShellWorkspace[] = [
  { id: 'north', name: 'North team' },
  { id: 'south', name: 'South team' },
]

describe('the navigation', () => {
  test('a branch starts open on its page, and only the page is announced', () => {
    const body = draw(<AppShellNav groups={onPeople} />)

    expect(byText(body, 'a', 'People').getAttribute('aria-current')).toBe(
      'page',
    )
    expect(
      byText(body, 'button', 'Contacts').getAttribute('aria-expanded'),
    ).toBe('true')
    expect(
      byText(body, 'button', 'Contacts').hasAttribute('aria-current'),
    ).toBe(false)
  })

  test('every link goes through renderLink', () => {
    const body = draw(
      <>
        <AppShellNav groups={onPeople} />
        <AppShellMainHeader
          breadcrumbs={[{ href: '/home', label: 'Home' }, { label: 'People' }]}
        />
      </>,
      {
        // oxlint-disable-next-line anchor-has-content -- the text arrives through the render prop
        renderLink: (href) => <a href={`/app${href}`} />,
      },
    )

    expect(
      [...body.querySelectorAll('a')].map((link) => link.getAttribute('href')),
    ).toEqual(['/app/people', '/app/home'])
  })

  test('the picked section is pressed and is not the page', () => {
    const body = draw(
      <AppShellSections
        sectionId="home"
        sections={[
          { icon: null, id: 'home', navigation: [], title: 'Home' },
          { icon: null, id: 'help', navigation: [], title: 'Help' },
        ]}
      />,
    )
    const [home, help] = body.querySelectorAll('button')

    expect(home?.getAttribute('aria-pressed')).toBe('true')
    expect(help?.getAttribute('aria-pressed')).toBe('false')
    expect(home?.hasAttribute('aria-current')).toBe(false)
  })
})

describe('the optional parts', () => {
  test('a header without a breadcrumb draws no empty landmark', () => {
    expect(
      draw(<AppShellMainHeader breadcrumbs={[]} />).querySelector('nav'),
    ).toBeNull()
  })

  test('one workspace shows its name and offers no menu', () => {
    const one = draw(
      <AppShellWorkspaceSwitcher
        workspaceId="north"
        workspaces={workspaces.slice(0, 1)}
      />,
    )
    const two = draw(
      <AppShellWorkspaceSwitcher workspaceId="north" workspaces={workspaces} />,
    )

    expect(one.textContent).toContain('North team')
    expect(one.querySelector('button')).toBeNull()
    expect(two.querySelector('button')).not.toBeNull()
  })

  test('the projects are links that say their progress', () => {
    const body = draw(
      <AppShellProjects
        projects={[{ href: '/site', progress: 0.6, title: 'New site' }]}
      />,
    )

    expect(body.querySelector('nav')?.getAttribute('aria-label')).toBe(
      'Projects',
    )
    expect(body.querySelector('a')?.getAttribute('href')).toBe('/site')
    expect(body.textContent).toContain('60%')
  })

  test('the usage is a meter named by its label and read by its text', () => {
    const body = draw(
      <AppShellUsage
        usage={{ label: 'Storage', max: 100, value: 72, valueLabel: '72 GB' }}
      />,
    )
    const meter = body.querySelector('[role="meter"]')
    const labelId = meter?.getAttribute('aria-labelledby') ?? ''

    expect(body.ownerDocument.getElementById(labelId)?.textContent).toBe(
      'Storage',
    )
    expect(meter?.getAttribute('aria-valuetext')).toBe('72 GB')
  })
})
