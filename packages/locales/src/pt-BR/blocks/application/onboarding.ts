import type { Onboarding1Labels } from '@tc96/blocks/application/onboarding/onboarding-1/types'

export const onboarding1Labels: Onboarding1Labels = {
  back: 'Voltar',
  errorTitle: 'Não foi possível continuar',
  finish: 'Concluir',
  next: 'Continuar',
  skip: 'Pular',
  start: 'Começar',
  stepOf: (current, total) => `Passo ${current} de ${total}`,
  successDescription:
    'Sua conta está configurada. Você já pode começar a usar.',
  successTitle: 'Tudo pronto',
  label: 'Configuração inicial',
  steps: 'Etapas da configuração',
}
