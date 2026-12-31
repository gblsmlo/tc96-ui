import type { PatternTexts } from '@tc96/patterns/locale/types'

export const actionBar: PatternTexts['actionBar'] = {
  clearSelection: 'Limpar seleção',
  label: 'Ações dos itens selecionados',
  move: 'Mover barra de ações',
  selected: (count) =>
    `${count} ${count === 1 ? 'selecionado' : 'selecionados'}`,
}
