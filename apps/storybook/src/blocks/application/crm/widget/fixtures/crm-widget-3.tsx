import { BuildingIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/patterns'
import type { CrmWidget3Props } from '@tc96/blocks/application/crm/widget/crm-widget-3'

const companyIcon = (
  <IconFrame>
    <BuildingIcon aria-hidden="true" />
  </IconFrame>
)

export const crmWidget3Args = {
  format: { currency: 'BRL', locale: 'pt-BR' },
  deals: [
    {
      company: 'Acme Corp',
      icon: companyIcon,
      id: 'acme',
      meta: 'Fecha em 30 jun.',
      name: 'Novo site',
      owner: { id: 'ana', label: 'Ana Martins' },
      stage: { label: 'Negociação', tone: 'warning' },
      value: 48000,
    },
    {
      company: 'Globex',
      icon: companyIcon,
      id: 'globex',
      meta: 'Fecha em 12 jul.',
      name: 'Licença anual',
      owner: { id: 'gabriel', label: 'Gabriel Melo' },
      stage: { label: 'Proposta' },
      value: 32500,
    },
    {
      company: 'Initech',
      icon: companyIcon,
      id: 'initech',
      meta: 'Fechado em 2 jun.',
      name: 'Pacote de implantação',
      owner: { id: 'marina', label: 'Marina Souza' },
      stage: { label: 'Ganho', tone: 'success' },
      value: 12500.5,
    },
  ],
  title: 'Principais negócios',
} satisfies CrmWidget3Props
