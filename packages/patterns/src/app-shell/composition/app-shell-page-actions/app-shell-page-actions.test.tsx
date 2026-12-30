import { afterEach, expect, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const { useState } = await import('react')
const { AppShell } = await import('../app-shell')
const { AppShellMain, AppShellMainHeader } = await import('../app-shell-main')
const { AppShellPageActions } = await import('./app-shell-page-actions')

window.matchMedia ??= (query: string) =>
  ({
    addEventListener() {},
    matches: false,
    media: query,
    removeEventListener() {},
  }) as unknown as MediaQueryList

afterEach(cleanup)

function Page() {
  const [saved, setSaved] = useState(false)
  return (
    <>
      <AppShellPageActions placement="breadcrumb">
        <button type="button">More</button>
      </AppShellPageActions>
      <AppShellPageActions>
        <button onClick={() => setSaved(true)} type="button">
          {saved ? 'Saved' : 'Save'}
        </button>
      </AppShellPageActions>
    </>
  )
}

const shell = (page: React.ReactNode) => (
  <AppShell>
    <AppShellMain>
      <AppShellMainHeader breadcrumbs={[{ label: 'Leads' }]}>
        <button type="button">Help</button>
      </AppShellMainHeader>
      {page}
    </AppShellMain>
  </AppShell>
)

const headerButtons = () =>
  within(screen.getByRole('banner'))
    .getAllByRole('button')
    .map((button) => button.textContent)

test('the header shows the actions of the page, which keep its state and leave with it', () => {
  const { rerender } = render(shell(<Page />))
  expect(headerButtons()).toEqual(['Toggle sidebar', 'More', 'Help', 'Save'])

  fireEvent.click(screen.getByRole('button', { name: 'Save' }))
  expect(headerButtons()).toEqual(['Toggle sidebar', 'More', 'Help', 'Saved'])

  rerender(shell(null))
  expect(headerButtons()).toEqual(['Toggle sidebar', 'Help'])
})

test('a page outside a shell shows its actions itself', () => {
  render(<Page />)

  expect(screen.getByRole('button', { name: 'Save' })).toBeDefined()
  expect(screen.getByRole('button', { name: 'More' })).toBeDefined()
})
