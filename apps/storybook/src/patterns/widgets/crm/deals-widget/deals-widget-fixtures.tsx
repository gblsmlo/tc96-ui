import { BuildingIcon } from '@phosphor-icons/react'
import { type DealsWidgetProps, IconFrame } from '@tc96/patterns'

const companyIcon = (
  <IconFrame>
    <BuildingIcon aria-hidden="true" />
  </IconFrame>
)

export const dealsWidgetArgs = {
  deals: [
    {
      company: 'Acme Corp',
      icon: companyIcon,
      id: 'acme',
      meta: 'Closes Jun 30',
      name: 'Website redesign',
      owner: { id: 'ana', label: 'Ana Martins' },
      stage: { label: 'Negotiation', tone: 'warning' },
      value: 48000,
    },
    {
      company: 'Globex',
      icon: companyIcon,
      id: 'globex',
      meta: 'Closes Jul 12',
      name: 'Annual license',
      owner: { id: 'gabriel', label: 'Gabriel Melo' },
      stage: { label: 'Proposal' },
      value: 32500,
    },
    {
      company: 'Initech',
      icon: companyIcon,
      id: 'initech',
      meta: 'Closed Jun 2',
      name: 'Onboarding package',
      owner: { id: 'marina', label: 'Marina Souza' },
      stage: { label: 'Won', tone: 'success' },
      value: 12500.5,
    },
  ],
  title: 'Top deals',
} satisfies DealsWidgetProps
