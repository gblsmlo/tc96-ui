import { afterEach, describe, expect, test } from 'bun:test'

await import('./dom')

const { cleanup, render } = await import('@testing-library/react')
const { SingleShell } = await import('../composition/single-shell/single-shell')

afterEach(cleanup)

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot="${name}"]`)

describe('SingleShell', () => {
  test('renders no sidebar and no footer when they are not passed', () => {
    const { container } = render(
      <SingleShell header="Header">Body</SingleShell>,
    )

    expect(slot(container, 'page-frame-header')?.textContent).toBe('Header')
    expect(slot(container, 'page-frame-content')?.textContent).toBe('Body')
    expect(slot(container, 'page-frame-sidebar')).toBeNull()
    expect(slot(container, 'page-frame-footer')).toBeNull()
  })

  test('renders the sidebar and the footer when they are passed', () => {
    const { container } = render(
      <SingleShell footer="Footer" header="Header" sidebar="Sidebar">
        Body
      </SingleShell>,
    )

    expect(slot(container, 'page-frame-sidebar')?.textContent).toBe('Sidebar')
    expect(slot(container, 'page-frame-footer')?.textContent).toBe('Footer')
  })

  test('keeps the header above the content only by default', () => {
    const { container } = render(
      <SingleShell header="Header" sidebar="Sidebar">
        Body
      </SingleShell>,
    )
    const header = slot(container, 'page-frame-header')

    expect(header?.classList.contains('col-start-1')).toBe(true)
    expect(header?.classList.contains('col-span-full')).toBe(false)
  })

  test('is an article with the name it is given', () => {
    const { getByRole } = render(
      <SingleShell aria-label="Annual plan" header="Header">
        Body
      </SingleShell>,
    )

    expect(getByRole('article', { name: 'Annual plan' })).toBeTruthy()
  })

  test('merges className into the root', () => {
    const { container } = render(
      <SingleShell className="max-w-none" header="Header">
        Body
      </SingleShell>,
    )
    const root = slot(container, 'single-shell')

    expect(root?.classList.contains('max-w-none')).toBe(true)
    expect(root?.classList.contains('mx-auto')).toBe(true)
    expect(root?.className).not.toContain('max-w-[clamp')
  })
})
