import { expect, test } from 'bun:test'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import { LocaleProvider } from '@tc96/primitives/lib/locale'
import { Spinner } from '@tc96/primitives/spinner'
import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ptBR } from './pt-BR/index'

const inPortuguese = (children: ReactNode) =>
  renderToStaticMarkup(
    <LocaleProvider locale={ptBR}>{children}</LocaleProvider>,
  )

test('gives its texts and its number format to primitives and patterns', () => {
  expect(inPortuguese(<Spinner />)).toContain('aria-label="Carregando"')
  const trend = inPortuguese(<TrendIndicator value={0.125} />)
  expect(trend).toContain('Alta')
  expect(trend).toContain('12,5')
})

test('loses to a text the app passes', () => {
  const own = { down: 'Caiu', flat: 'Igual', up: 'Subiu' }
  expect(inPortuguese(<TrendIndicator labels={own} value={1} />)).toContain(
    'Subiu',
  )
})

test('without it the texts are in English', () => {
  expect(renderToStaticMarkup(<Spinner />)).toContain('aria-label="Loading"')
})
