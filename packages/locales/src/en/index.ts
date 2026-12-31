import type { Locale } from '@tc96/patterns/locale/types'
import { patterns } from './patterns/index'
import { primitives } from './primitives'
import { vocabulary } from './vocabulary'

/** English, the language the library has without a `LocaleProvider`. Pass it to switch back from another one. */
export const en: Locale = { patterns, primitives, tag: 'en-US', vocabulary }
