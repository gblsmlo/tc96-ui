import { ptBR as calendar } from '@daypicker/react/locale/pt-BR'
import type { Locale } from '@tc96/patterns/locale/types'
import { patterns } from './patterns/index'
import { primitives } from './primitives'
import { vocabulary } from './vocabulary'

/** Brazilian Portuguese, for `LocaleProvider`. */
export const ptBR: Locale = {
  calendar,
  patterns,
  primitives,
  tag: 'pt-BR',
  vocabulary,
}
