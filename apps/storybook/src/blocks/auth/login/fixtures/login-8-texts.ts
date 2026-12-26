import { authCommonLabels } from '../../shared/auth-texts.ts'
import type { Login8Labels } from '@tc96/blocks/auth/login/login-8/types'

const labels: Login8Labels = {
  description: 'Informe seu e-mail e enviaremos um link para você entrar.',
  email: authCommonLabels.email,
  emailHint: 'Seu link de acesso vale por 15 minutos.',
  errorTitle: authCommonLabels.errorTitle,
  providerContinue: authCommonLabels.providerContinue,
  providersGroup: authCommonLabels.providersGroup,
  providersSeparator: 'ou continue com',
  submit: 'Enviar link de acesso',
  title: 'Entrar na sua conta',
}

export const login8PtBr = { labels }
