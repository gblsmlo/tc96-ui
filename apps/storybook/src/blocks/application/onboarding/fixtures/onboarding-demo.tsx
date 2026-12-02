import type { OnboardingStep } from '@tc96/ui/blocks/application/onboarding/onboarding-1'

export const simpleSteps: OnboardingStep[] = [
  {
    content: <p className="text-sm">Nome, cargo e foto do seu perfil.</p>,
    description: 'Conte quem você é para personalizar a experiência.',
    id: 'profile',
    title: 'Seu perfil',
  },
  {
    content: <p className="text-sm">Nome e endereço do espaço de trabalho.</p>,
    description: 'É onde seu time vai organizar projetos e tarefas.',
    id: 'workspace',
    title: 'Seu espaço de trabalho',
  },
  {
    content: <p className="text-sm">Convide pessoas por e-mail.</p>,
    description: 'Você pode convidar mais pessoas depois.',
    id: 'invite',
    title: 'Convide seu time',
  },
]
