import axe from 'axe-core'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { page } from 'vitest/browser'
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
  [
    'PageInbox',
    '/inbox',
    () =>
      page
        .getByText('Revisar minuta do contrato social da Padaria Trigo Bom')
        .first(),
  ],
  [
    'PageMatters',
    '/matters',
    () =>
      page.getByText('Ação de cobrança contra fornecedor de farinha').first(),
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
