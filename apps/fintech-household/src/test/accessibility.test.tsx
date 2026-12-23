import axe from 'axe-core'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { appPages, pageLoaded } from './pages.ts'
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

const isDark = () => document.documentElement.classList.contains('dark')

const signedOutPages = [
  ['/login', 'Entrar'],
  ['/signup', 'Criar conta'],
  ['/forgot-password', /Enviar/],
  ['/invite/invite-teresa', /./],
] as const

afterEach(() => {
  vi.restoreAllMocks()
})

describe.each(['light', 'dark'] as const)('in the %s theme', (theme) => {
  test.each(appPages)('$path has no axe violation', async ({ path, title }) => {
    preferTheme(theme)
    renderApp(path)
    await pageLoaded(title)
    expect(isDark()).toBe(theme === 'dark')
    expect(await violations()).toEqual([])
  })

  test.each(signedOutPages)('%s has no axe violation', async (path, action) => {
    preferTheme(theme)
    renderApp(path, { session: null })
    await expect
      .element(page.getByRole('button', { name: action }).first())
      .toBeVisible()
    expect(isDark()).toBe(theme === 'dark')
    expect(await violations()).toEqual([])
  })

  test('a row under the pointer keeps the contrast of its badge', async () => {
    preferTheme(theme)
    renderApp('/transactions')
    await pageLoaded('Transações')
    await page.getByRole('row').nth(1).hover()
    expect(await violations()).toEqual([])
  })

  test('the new entry, with the values still empty, has no axe violation', async () => {
    preferTheme(theme)
    renderApp('/transactions')
    await pageLoaded('Transações')
    await page.getByRole('button', { name: 'Novo lançamento' }).click()
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('textbox', { name: 'Valor' }).fill('10')
    await dialog.getByRole('button', { name: 'Sem descrição' }).click()
    await userEvent.keyboard('Feira{Enter}')
    await dialog.getByRole('button', { name: 'Continuar' }).click()
    await expect.element(dialog.getByText('Adicionar tag')).toBeVisible()
    expect(await violations()).toEqual([])
  })
})
