import type { PrimitiveTexts } from '@tc96/primitives/lib/locale'

export const primitives: PrimitiveTexts = {
  anchoredNotifications: 'Notificações ancoradas',
  clearSelection: 'Limpar seleção',
  close: 'Fechar',
  decrease: 'Diminuir',
  increase: 'Aumentar',
  loading: 'Carregando',
  next: 'Próxima',
  nextPage: 'Ir para a próxima página',
  notifications: 'Notificações',
  numberField: 'Campo numérico',
  previous: 'Anterior',
  previousPage: 'Ir para a página anterior',
  remove: 'Remover',
  showOptions: 'Mostrar opções',
  suggestions: 'Sugestões',
  suggestionsAvailable: (count) =>
    `${count} ${count === 1 ? 'sugestão disponível' : 'sugestões disponíveis'}. Use as setas para cima e para baixo para navegar.`,
}
