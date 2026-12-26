import type { ProjectWidget2Props } from '@tc96/blocks/widgets/project-widget/project-widget-2'

export const projectWidget2Args = {
  locale: 'pt-BR',
  milestones: [
    {
      date: '18 de dez.',
      detail: '6 de 6 condições cumpridas',
      id: 'pilot',
      label: 'Teste com 20 clientes',
      state: 'done',
    },
    {
      blocker: {
        days: 9,
        owner: { id: 'otavio', label: 'Otávio Reis' },
        reason: 'A loja pediu uma nova política de privacidade.',
      },
      date: '8 de jan.',
      detail: '2 de 5 condições cumpridas',
      id: 'store',
      label: 'Aprovação na loja',
      state: 'blocked',
    },
    {
      date: '25 de jan.',
      detail: '1 de 4 condições cumpridas',
      id: 'launch',
      label: 'Lançamento para todos',
      state: 'at-risk',
    },
    {
      date: '15 de fev.',
      id: 'review',
      label: 'Revisão com os clientes',
      state: 'on-track',
    },
  ],
  title: 'Próximos marcos',
} satisfies ProjectWidget2Props
