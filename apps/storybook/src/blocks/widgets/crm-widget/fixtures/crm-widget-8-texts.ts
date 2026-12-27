import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { CrmWidget8Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-8/types'

const labels: CrmWidget8Labels = {
  ...widgetLoadLabels,
  action: 'Enviar proposta',
  activeFilters: (count) =>
    `Filtrar interações, ${count} ${count === 1 ? 'selecionada' : 'selecionadas'}`,
  calls: 'Ligações',
  chart: 'Interações por mês',
  clearFilters: 'Limpar filtros',
  email: 'E-mail',
  empty: 'Nenhuma interação',
  errorTitle: 'Não foi possível carregar o relacionamento',
  filter: 'Filtrar interações',
  items: 'Negócios',
  loading: 'Carregando o relacionamento',
  meetings: 'Reuniões',
  messages: 'Mensagens',
  phone: 'Ligar',
  stats: 'Resumo',
  tasks: 'Tarefas',
  whatsapp: 'WhatsApp',
}

export const crmWidget8PtBr = { labels }
