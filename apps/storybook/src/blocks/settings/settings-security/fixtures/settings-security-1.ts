export const privacySchema = {
  defaults: { 'support-access': false, 'usage-analytics': true },
  fields: [
    {
      control: 'switch',
      description: 'Compartilhe dados anônimos de uso para melhorar o produto.',
      id: 'usage-analytics',
      title: 'Análise de uso',
    },
    {
      control: 'switch',
      description:
        'Permita que a equipe de suporte veja sua conta ao pedir ajuda.',
      id: 'support-access',
      title: 'Acesso do suporte',
    },
  ],
} as const

export const planControls: {
  checked: boolean
  description: string
  id: string
  plan: 'beta' | 'pro'
  title: string
}[] = [
  {
    checked: true,
    description: 'Mantenha o histórico de acessos por 12 meses.',
    id: 'audit-retention',
    plan: 'pro',
    title: 'Retenção estendida de logs',
  },
  {
    checked: false,
    description: 'Oculte o conteúdo dos e-mails nos resultados de busca.',
    id: 'redact-search',
    plan: 'beta',
    title: 'Busca com dados ocultos',
  },
]

export const dataExport = {
  action: 'Exportar dados',
  description: 'Baixe uma cópia de tudo que a conta guarda sobre você.',
  title: 'Exportar meus dados',
}
