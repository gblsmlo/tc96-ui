/** The widgets of the patterns take currency units and format in dollars. */

import type { Cents } from '../../domain/types.ts'

export const toUnits = (cents: Cents): number => cents / 100

export const money = { currency: 'BRL', locale: 'pt-BR' } as const
