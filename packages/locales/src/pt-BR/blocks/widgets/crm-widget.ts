import type { CrmWidget1Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-1'
import type { CrmWidget2Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-2'
import type { CrmWidget3Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-3'
import type { CrmWidget4Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-4'
import type { CrmWidget5Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-5/types'
import type { CrmWidget6Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-6/types'
import type { CrmWidget7Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-7/types'
import type { CrmWidget8Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-8/types'
import type { CrmWidget9Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-9'

export const crmWidget1Labels: CrmWidget1Labels = {
  empty: 'Sem atividades',
  errorTitle: 'Não foi possível carregar a atividade',
  loading: 'Carregando a atividade',
  list: 'Atividades',
}

export const crmWidget2Labels: CrmWidget2Labels = {
  activities: 'Atividade recente',
  empty: 'Sem atividades',
  email: 'E-mail',
  phone: 'Ligar',
  whatsapp: 'WhatsApp',
  errorTitle: 'Não foi possível carregar o contato',
  loading: 'Carregando o contato',
}

export const crmWidget3Labels: CrmWidget3Labels = {
  empty: 'Sem negócios',
  errorTitle: 'Não foi possível carregar os negócios',
  loading: 'Carregando os negócios',
  list: 'Negócios',
}

export const crmWidget4Labels: CrmWidget4Labels = {
  count: (count) => (count === 1 ? '1 negócio' : `${count} negócios`),
  empty: 'Sem etapas',
  total: 'Total no funil',
  errorTitle: 'Não foi possível carregar o funil',
  loading: 'Carregando o funil',
  list: 'Etapas',
}

export const crmWidget5Labels: CrmWidget5Labels = {
  errorTitle: 'Não foi possível carregar o contato',
  items: 'Negócios',
  loading: 'Carregando contato',
  stats: 'Resumo',
}

export const crmWidget6Labels: CrmWidget6Labels = {
  action: 'Enviar proposta',
  errorTitle: 'Não foi possível carregar o contato',
  items: 'Negócios',
  loading: 'Carregando contato',
  stats: 'Resumo',
}

export const crmWidget7Labels: CrmWidget7Labels = {
  action: 'Enviar proposta',
  errorTitle: 'Não foi possível carregar o contato',
  items: 'Negócios',
  loading: 'Carregando contato',
  more: 'Mais ações do contato',
  stats: 'Resumo',
}

export const crmWidget8Labels: CrmWidget8Labels = {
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

export const crmWidget9Labels: CrmWidget9Labels = {
  advance: (stage) => `Avançar para ${stage}`,
  empty: 'Sem etapa neste funil',
  errorTitle: 'Não foi possível carregar o andamento',
  loading: 'Carregando o andamento',
  lost: 'Perdida',
  position: (index, total) => `Etapa ${index} de ${total}`,
  stages: 'Etapas',
  win: 'Marcar como ganha',
  won: 'Ganha',
}
