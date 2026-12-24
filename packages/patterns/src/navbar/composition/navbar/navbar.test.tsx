import { afterEach, expect, mock, test } from 'bun:test'

await import('../../test/dom')

const { MenuItem } = await import('@tc96/primitives/menu')
const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const {
  Navbar,
  NavbarBrand,
  NavbarBreadcrumb,
  NavbarCenter,
  NavbarEnd,
  NavbarLinks,
  NavbarPeople,
  NavbarRow,
  NavbarStart,
  NavbarSwitcher,
  NavbarTitle,
  NavbarUserMenu,
} = await import('../index')

afterEach(cleanup)

const user = { email: 'ana@example.com', name: 'Ana Lima' }

const people = ['Ana Lima', 'Bruno Reis', 'Carla Dias', 'Davi Melo'].map(
  (name) => ({ id: name, name }),
)

const imageNames = () =>
  screen.getAllByRole('img').map((image) => image.getAttribute('aria-label'))

test('every link comes from the renderLink of the bar', () => {
  render(
    <Navbar
      renderLink={(href) => (
        // oxlint-disable-next-line anchor-has-content -- the text arrives through the render prop
        <a href={`/app${href}`} />
      )}
    >
      <NavbarBrand href="/" name="Orbit" />
      <NavbarBreadcrumb
        items={[{ href: '/projects', label: 'Projects' }, { label: 'Atlas' }]}
      />
      <NavbarLinks items={[{ href: '/pricing', label: 'Pricing' }]} />
    </Navbar>,
  )

  expect(
    screen
      .getAllByRole('link')
      .map((link) => [link.textContent, link.getAttribute('href')]),
  ).toEqual([
    ['Orbit', '/app/'],
    ['Projects', '/app/projects'],
    ['Pricing', '/app/pricing'],
  ])
})

test('a brand with no href is text', () => {
  render(
    <Navbar>
      <NavbarBrand name="Orbit" />
    </Navbar>,
  )

  expect(screen.getByRole('banner').textContent).toBe('Orbit')
  expect(screen.queryByRole('link')).toBeNull()
})

test('the title is the heading of the page', () => {
  render(<NavbarTitle description="Saved 2 minutes ago">Welcome</NavbarTitle>)

  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Welcome')
  expect(screen.getByText('Saved 2 minutes ago')).toBeTruthy()
})

test('people beyond the limit are counted', () => {
  render(
    <Navbar>
      <NavbarPeople max={2} people={people} />
    </Navbar>,
  )

  expect(imageNames()).toEqual(['Ana Lima', 'Bruno Reis', '2 more people'])
})

test('people within the limit are not counted, and nobody draws nothing', () => {
  const { rerender } = render(
    <Navbar>
      <NavbarPeople people={people.slice(0, 3)} />
    </Navbar>,
  )
  expect(imageNames()).toEqual(['Ana Lima', 'Bruno Reis', 'Carla Dias'])

  rerender(
    <Navbar>
      <NavbarPeople people={[]} />
    </Navbar>,
  )
  expect(screen.getByRole('banner').childElementCount).toBe(0)
})

test('the switcher shows the current option and is named by its label', () => {
  render(
    <NavbarSwitcher
      groups={[{ options: [{ id: 'atlas', label: 'Atlas' }] }]}
      label="Project: Atlas"
      value="atlas"
    />,
  )

  expect(
    screen.getByRole('button', { name: 'Project: Atlas' }).textContent,
  ).toBe('Atlas')
})

test('the account menu holds the items of the app before sign out', async () => {
  render(
    <Navbar>
      <NavbarUserMenu onSignOut={mock()} user={user}>
        <MenuItem>Settings</MenuItem>
      </NavbarUserMenu>
    </Navbar>,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Account' }))
  const menu = await screen.findByRole('menu')

  expect(
    within(menu)
      .getAllByRole('menuitem')
      .map((item) => item.textContent),
  ).toEqual(['Settings', 'Sign out'])
  expect(within(menu).getByText('ana@example.com')).toBeTruthy()
})

test('with no handler the account menu has no theme and no sign out', async () => {
  render(
    <Navbar>
      <NavbarUserMenu theme="light" user={user} />
    </Navbar>,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Account' }))
  const menu = await screen.findByRole('menu')

  expect(within(menu).queryByRole('menuitem')).toBeNull()
  expect(within(menu).queryByRole('menuitemradio')).toBeNull()
})

test('any slot can be left out', () => {
  render(
    <Navbar>
      <NavbarStart>start</NavbarStart>
      <NavbarCenter>center</NavbarCenter>
      <NavbarEnd>end</NavbarEnd>
      <NavbarRow>row</NavbarRow>
    </Navbar>,
  )
  expect(screen.getByRole('banner').textContent).toBe('startcenterendrow')
  cleanup()

  render(
    <Navbar>
      <NavbarEnd>end</NavbarEnd>
    </Navbar>,
  )
  expect(screen.getByRole('banner').textContent).toBe('end')
})
