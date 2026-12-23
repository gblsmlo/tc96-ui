import axe from 'axe-core'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { renderApp } from './render-app.tsx'

const systemDark = '(prefers-color-scheme: dark)'

/** Makes the system theme, which the app follows by default, the one under test. */
function preferTheme(theme: 'dark' | 'light') {
  const matchMedia = window.matchMedia.bind(window)
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => {
    const list = matchMedia(query)
    if (query !== systemDark) return list
    return Object.defineProperty(list, 'matches', { value: theme === 'dark' })
  })
}

const violations = async () => {
  await Promise.allSettled(
    document
      .getAnimations()
      .filter(
        (animation) => animation.effect?.getTiming().iterations !== Infinity,
      )
      .map((animation) => animation.finished),
  )
  const results = await axe.run(document.body)
  return results.violations.map(({ help, id, nodes }) => ({
    help,
    id,
    nodes: nodes.map(
      ({ failureSummary, html }) => `${html}\n${failureSummary}`,
    ),
  }))
}

const pages = [
  ['PageLogin', '/login', () => page.getByLabelText('E-mail')],
  [
    'PageTasks',
    '/tasks',
    () => page.getByText('Corrigir o erro do checkout na página de preços'),
  ],
  [
    'PageDeals',
    '/deals',
    () =>
      page.getByRole('button', {
        name: 'Abrir Implantação de ERP na Padaria Pão Dourado',
      }),
  ],
  ['PageContacts', '/contacts', () => page.getByText('Helena Prado')],
  [
    'PageContact',
    '/contacts/person-101',
    () => page.getByRole('textbox', { name: 'E-mail' }),
  ],
  [
    'PageCompanies',
    '/companies',
    () => page.getByText('Moinho Santa Clara Ltda.'),
  ],
  [
    'PageCalendar',
    '/calendar',
    () => page.getByText('Ligação com o contador').first(),
  ],
  [
    'PageSettings',
    '/settings',
    () => page.getByRole('textbox', { name: 'Nome do workspace' }),
  ],
] as const

afterEach(() => {
  vi.restoreAllMocks()
})

describe.each(['light', 'dark'] as const)('in the %s theme', (theme) => {
  test.each(pages)('%s has no axe violation', async (_name, path, loaded) => {
    preferTheme(theme)
    renderApp(path)
    await expect.element(loaded()).toBeVisible()
    expect(document.documentElement.classList.contains('dark')).toBe(
      theme === 'dark',
    )
    expect(await violations()).toEqual([])
  })
})

test('the keyboard reaches the main action of PageTasks', async () => {
  renderApp('/tasks')
  const create = page.getByRole('button', { name: 'Nova tarefa' })
  await expect.element(create).toBeVisible()
  const toolbar = create.element().closest('[role="toolbar"]')
  const focusIsInToolbar = () => toolbar?.contains(document.activeElement)

  // A toolbar is one tab stop; the arrow keys move inside it.
  for (let step = 0; step < 20 && !focusIsInToolbar(); step += 1)
    await userEvent.tab()
  expect(focusIsInToolbar()).toBe(true)
  for (let step = 0; step < 10; step += 1) {
    if (document.activeElement === create.element()) break
    await userEvent.keyboard('{ArrowRight}')
  }

  await expect.element(create).toHaveFocus()
})
