import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { Login9Labels } from '@tc96/blocks/auth/login/login-9/types'

const labels: Login9Labels = {
  asideLabel: 'Depoimento de cliente',
  description: 'Informe seu e-mail e enviaremos um link para você entrar.',
  email: authCommonLabels.email,
  emailHint: 'Seu link de acesso vale por 15 minutos.',
  errorTitle: authCommonLabels.errorTitle,
  providerContinue: authCommonLabels.providerContinue,
  providersGroup: authCommonLabels.providersGroup,
  providersSeparator: 'ou continue com',
  rating: (stars) => `Avaliação: ${stars} de 5 estrelas`,
  submit: 'Enviar link de acesso',
  title: 'Entrar na sua conta',
}

export const login9PtBr = { labels }
