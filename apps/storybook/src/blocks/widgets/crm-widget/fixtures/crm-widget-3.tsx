import type { CrmWidget3Props } from '@tc96/blocks/widgets/crm-widget/crm-widget-3'

export const crmWidget3Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  deals: [
    {
      company: 'Acme Corp',
      id: 'acme',
      meta: 'Fecha em 30 jun.',
      name: 'Novo site',
      stage: { label: 'Negociação', tone: 'warning' },
      value: 48000,
    },
    {
      company: 'Globex',
      id: 'globex',
      meta: 'Fecha em 12 jul.',
      name: 'Licença anual',
      stage: { label: 'Proposta' },
      value: 32500,
    },
    {
      company: 'Initech',
      id: 'initech',
      meta: 'Fechado em 2 jun.',
      name: 'Pacote de implantação',
      stage: { label: 'Ganho', tone: 'success' },
      value: 12500.5,
    },
  ],
  title: 'Principais negócios',
} satisfies CrmWidget3Props
